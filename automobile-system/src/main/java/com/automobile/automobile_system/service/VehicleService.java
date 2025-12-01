package com.automobile.automobile_system.service;

import com.automobile.automobile_system.dto.VehicleDto;
import com.automobile.automobile_system.entity.TestDriveRequest;
import com.automobile.automobile_system.entity.Vehicle;
import com.automobile.automobile_system.entity.VehiclePurchase;
import com.automobile.automobile_system.exception.ResourceNotFoundException;
import com.automobile.automobile_system.repository.TestDriveRequestRepository;
import com.automobile.automobile_system.repository.VehiclePurchaseRepository;
import com.automobile.automobile_system.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class VehicleService {

    private static final String UPLOAD_DIR = "uploads/vehicles/";

    @Autowired
    private VehicleRepository vehicleRepository;
    
    @Autowired
    private TestDriveRequestRepository testDriveRequestRepository;
    
    @Autowired
    private VehiclePurchaseRepository vehiclePurchaseRepository;

    public VehicleDto addVehicle(VehicleDto vehicleDto) {
        Vehicle vehicle = new Vehicle();
        vehicle.setVehicleName(vehicleDto.getVehicleName());
        vehicle.setModel(vehicleDto.getModel());
        vehicle.setBrand(vehicleDto.getBrand());
        vehicle.setManufacturingYear(vehicleDto.getManufacturingYear());
        vehicle.setPrice(vehicleDto.getPrice());
        vehicle.setImagePath(vehicleDto.getImagePath());

        Vehicle savedVehicle = vehicleRepository.save(vehicle);
        return convertToDto(savedVehicle);
    }

    public VehicleDto updateVehicle(Long id, VehicleDto vehicleDto) {
        Vehicle vehicle = vehicleRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found with id: " + id));

        vehicle.setVehicleName(vehicleDto.getVehicleName());
        vehicle.setModel(vehicleDto.getModel());
        vehicle.setBrand(vehicleDto.getBrand());
        vehicle.setManufacturingYear(vehicleDto.getManufacturingYear());
        vehicle.setPrice(vehicleDto.getPrice());
        if (vehicleDto.getImagePath() != null && !vehicleDto.getImagePath().isEmpty()) {
            vehicle.setImagePath(vehicleDto.getImagePath());
        }

        Vehicle updatedVehicle = vehicleRepository.save(vehicle);
        return convertToDto(updatedVehicle);
    }

    public void deleteVehicle(Long id) {
        Vehicle vehicle = vehicleRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found with id: " + id));
        
        // Delete all associated test drive requests
        List<TestDriveRequest> testDriveRequests = testDriveRequestRepository.findByVehicle(vehicle);
        if (!testDriveRequests.isEmpty()) {
            testDriveRequestRepository.deleteAll(testDriveRequests);
        }
        
        // Delete all associated purchases
        List<VehiclePurchase> purchases = vehiclePurchaseRepository.findByVehicle(vehicle);
        if (!purchases.isEmpty()) {
            vehiclePurchaseRepository.deleteAll(purchases);
        }
        
        // Delete the vehicle image file if it exists
        if (vehicle.getImagePath() != null && !vehicle.getImagePath().isEmpty()) {
            try {
                Path imagePath = Paths.get(UPLOAD_DIR + vehicle.getImagePath());
                File imageFile = imagePath.toFile();
                if (imageFile.exists()) {
                    Files.delete(imagePath);
                }
            } catch (Exception e) {
                // Log error but don't fail deletion if image deletion fails
                System.err.println("Failed to delete vehicle image file: " + vehicle.getImagePath());
                e.printStackTrace();
            }
        }
        
        // Delete the vehicle itself
        vehicleRepository.delete(vehicle);
    }

    public VehicleDto getVehicleById(Long id) {
        Vehicle vehicle = vehicleRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found with id: " + id));
        return convertToDto(vehicle);
    }

    public List<VehicleDto> getAllVehicles() {
        return vehicleRepository.findAll().stream()
            .map(this::convertToDto)
            .collect(Collectors.toList());
    }

    public List<VehicleDto> searchVehicles(String keyword) {
        return vehicleRepository.searchVehicles(keyword).stream()
            .map(this::convertToDto)
            .collect(Collectors.toList());
    }

    private VehicleDto convertToDto(Vehicle vehicle) {
        VehicleDto dto = new VehicleDto();
        dto.setId(vehicle.getId());
        dto.setVehicleName(vehicle.getVehicleName());
        dto.setModel(vehicle.getModel());
        dto.setBrand(vehicle.getBrand());
        dto.setManufacturingYear(vehicle.getManufacturingYear());
        dto.setPrice(vehicle.getPrice());
        dto.setImagePath(vehicle.getImagePath());
        return dto;
    }
}

