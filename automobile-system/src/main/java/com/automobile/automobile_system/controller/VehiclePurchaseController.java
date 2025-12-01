package com.automobile.automobile_system.controller;

import com.automobile.automobile_system.dto.VehiclePurchaseDto;
import com.automobile.automobile_system.entity.VehiclePurchase;
import com.automobile.automobile_system.service.VehiclePurchaseService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class VehiclePurchaseController {

    @Autowired
    private VehiclePurchaseService vehiclePurchaseService;

    @PostMapping("/user/vehicle/purchase")
    public ResponseEntity<Map<String, Object>> createPurchase(@Valid @RequestBody VehiclePurchaseDto purchaseDto) {
        try {
            VehiclePurchase purchase = vehiclePurchaseService.createPurchase(purchaseDto);
            Map<String, Object> response = new HashMap<>();
            response.put("purchaseId", purchase.getId());
            response.put("message", "Purchase created successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @PostMapping("/user/vehicle/purchase/{purchaseId}/payment")
    public ResponseEntity<Map<String, String>> completePayment(@PathVariable Long purchaseId) {
        try {
            vehiclePurchaseService.completePayment(purchaseId);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Payment completed successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> response = new HashMap<>();
            response.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }

    @GetMapping("/user/vehicle/purchase/{purchaseId}")
    public ResponseEntity<VehiclePurchase> getPurchase(@PathVariable Long purchaseId) {
        VehiclePurchase purchase = vehiclePurchaseService.getPurchaseById(purchaseId);
        return ResponseEntity.ok(purchase);
    }

    @GetMapping("/user/purchases/my-purchases")
    public ResponseEntity<List<VehiclePurchase>> getMyPurchases(@RequestParam Long userId) {
        List<VehiclePurchase> purchases = vehiclePurchaseService.getPurchasesByUserId(userId);
        return ResponseEntity.ok(purchases);
    }

    @GetMapping("/admin/purchases/all")
    public ResponseEntity<List<VehiclePurchase>> getAllPurchases() {
        List<VehiclePurchase> purchases = vehiclePurchaseService.getAllPurchases();
        return ResponseEntity.ok(purchases);
    }

    @PostMapping("/admin/purchases/{purchaseId}/reply")
    public ResponseEntity<Map<String, String>> replyToPurchase(
            @PathVariable Long purchaseId,
            @RequestBody Map<String, String> replyData) {
        try {
            String replyMessage = replyData.get("replyMessage");
            if (replyMessage == null || replyMessage.trim().isEmpty()) {
                Map<String, String> response = new HashMap<>();
                response.put("error", "Reply message is required");
                return ResponseEntity.badRequest().body(response);
            }
            vehiclePurchaseService.replyToPurchase(purchaseId, replyMessage);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Reply sent successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> response = new HashMap<>();
            response.put("error", e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
}

