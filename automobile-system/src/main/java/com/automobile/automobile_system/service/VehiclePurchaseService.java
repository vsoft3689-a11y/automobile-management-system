package com.automobile.automobile_system.service;

import com.automobile.automobile_system.dto.VehiclePurchaseDto;
import com.automobile.automobile_system.entity.User;
import com.automobile.automobile_system.entity.Vehicle;
import com.automobile.automobile_system.entity.VehiclePurchase;
import com.automobile.automobile_system.exception.ResourceNotFoundException;
import com.automobile.automobile_system.repository.UserRepository;
import com.automobile.automobile_system.repository.VehiclePurchaseRepository;
import com.automobile.automobile_system.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class VehiclePurchaseService {

    @Autowired
    private VehiclePurchaseRepository vehiclePurchaseRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    public VehiclePurchase createPurchase(VehiclePurchaseDto purchaseDto) {
        Vehicle vehicle = vehicleRepository.findById(purchaseDto.getVehicleId())
            .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found with id: " + purchaseDto.getVehicleId()));
        
        User user = userRepository.findById(purchaseDto.getUserId())
            .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + purchaseDto.getUserId()));

        VehiclePurchase purchase = new VehiclePurchase();
        purchase.setVehicle(vehicle);
        purchase.setUser(user);
        purchase.setName(purchaseDto.getName());
        purchase.setEmail(purchaseDto.getEmail());
        purchase.setPaymentCompleted(false);
        purchase.setStatus(VehiclePurchase.PurchaseStatus.PENDING);

        VehiclePurchase savedPurchase = vehiclePurchaseRepository.save(purchase);
        
        // Notify admin about purchase request
        emailService.sendPurchaseRequestNotification(savedPurchase);
        
        return savedPurchase;
    }
    
    public List<VehiclePurchase> getAllPurchases() {
        return vehiclePurchaseRepository.findAll();
    }
    
    public VehiclePurchase replyToPurchase(Long purchaseId, String replyMessage) {
        VehiclePurchase purchase = vehiclePurchaseRepository.findById(purchaseId)
            .orElseThrow(() -> new ResourceNotFoundException("Purchase not found with id: " + purchaseId));
        
        purchase.setAdminReply(replyMessage);
        VehiclePurchase updatedPurchase = vehiclePurchaseRepository.save(purchase);
        
        // Send reply email to user
        emailService.sendPurchaseReplyEmail(updatedPurchase, replyMessage);
        
        return updatedPurchase;
    }

    public VehiclePurchase completePayment(Long purchaseId) {
        VehiclePurchase purchase = vehiclePurchaseRepository.findById(purchaseId)
            .orElseThrow(() -> new ResourceNotFoundException("Purchase not found with id: " + purchaseId));

        purchase.setPaymentCompleted(true);
        VehiclePurchase savedPurchase = vehiclePurchaseRepository.save(purchase);
        
        // Send confirmation email
        emailService.sendVehiclePurchaseConfirmation(
            savedPurchase.getEmail(),
            savedPurchase.getName(),
            savedPurchase.getVehicle().getVehicleName(),
            savedPurchase.getVehicle().getBrand(),
            savedPurchase.getVehicle().getModel(),
            savedPurchase.getVehicle().getPrice()
        );
        
        return savedPurchase;
    }

    public VehiclePurchase getPurchaseById(Long purchaseId) {
        return vehiclePurchaseRepository.findById(purchaseId)
            .orElseThrow(() -> new ResourceNotFoundException("Purchase not found with id: " + purchaseId));
    }
    
    public List<VehiclePurchase> getPurchasesByUserId(Long userId) {
        return vehiclePurchaseRepository.findByUserId(userId);
    }
}

