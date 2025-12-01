package com.automobile.automobile_system.controller;

import com.automobile.automobile_system.dto.ApproveTestDriveRequest;
import com.automobile.automobile_system.dto.TestDriveRequestDto;
import com.automobile.automobile_system.entity.TestDriveRequest;
import com.automobile.automobile_system.service.TestDriveService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class TestDriveController {

    @Autowired
    private TestDriveService testDriveService;

    @PostMapping("/test-drive/public/request")
    public ResponseEntity<TestDriveRequestDto> createTestDriveRequest(
            @RequestParam Long vehicleId,
            @RequestParam Long userId,
            @RequestParam String name,
            @RequestParam String email,
            @RequestParam String selectedDate,
            @RequestParam(defaultValue = "true") boolean directBooking) {
        
        LocalDate date = LocalDate.parse(selectedDate);
        TestDriveRequest request = testDriveService.createTestDriveRequest(vehicleId, userId, name, email, date, directBooking);
        return ResponseEntity.ok(convertToDto(request));
    }

    @GetMapping("/admin/test-drive/all")
    public ResponseEntity<List<TestDriveRequestDto>> getAllTestDriveRequests() {
        List<TestDriveRequest> requests = testDriveService.getAllTestDriveRequests();
        List<TestDriveRequestDto> dtos = requests.stream()
            .map(this::convertToDto)
            .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/user/test-drive/my-requests")
    public ResponseEntity<List<TestDriveRequestDto>> getUserTestDriveRequests(@RequestParam Long userId) {
        List<TestDriveRequest> requests = testDriveService.getUserTestDriveRequests(userId);
        List<TestDriveRequestDto> dtos = requests.stream()
            .map(this::convertToDto)
            .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @PostMapping("/admin/test-drive/{requestId}/approve")
    public ResponseEntity<TestDriveRequestDto> approveTestDriveRequest(
            @PathVariable Long requestId,
            @Valid @RequestBody ApproveTestDriveRequest approveRequest) {
        
        TestDriveRequest request = testDriveService.approveTestDriveRequest(
            requestId, 
            approveRequest.getApprovedDateTime(), 
            approveRequest.getApprovedDay()
        );
        return ResponseEntity.ok(convertToDto(request));
    }

    @PostMapping("/user/test-drive/{requestId}/payment")
    public ResponseEntity<TestDriveRequestDto> completePayment(@PathVariable Long requestId) {
        TestDriveRequest request = testDriveService.completePayment(requestId);
        return ResponseEntity.ok(convertToDto(request));
    }

    @PostMapping("/admin/test-drive/{requestId}/accept")
    public ResponseEntity<TestDriveRequestDto> acceptTestDrive(@PathVariable Long requestId) {
        TestDriveRequest request = testDriveService.acceptTestDrive(requestId);
        return ResponseEntity.ok(convertToDto(request));
    }

    @GetMapping("/test-drive/public/{requestId}")
    public ResponseEntity<TestDriveRequestDto> getTestDriveRequestById(@PathVariable Long requestId) {
        TestDriveRequest request = testDriveService.getTestDriveRequestById(requestId);
        return ResponseEntity.ok(convertToDto(request));
    }

    private TestDriveRequestDto convertToDto(TestDriveRequest request) {
        TestDriveRequestDto dto = new TestDriveRequestDto();
        dto.setId(request.getId());
        dto.setName(request.getName());
        dto.setEmail(request.getEmail());
        dto.setSelectedDate(request.getSelectedDate());
        dto.setVehicleId(request.getVehicle().getId());
        dto.setUserId(request.getUser().getId());
        dto.setStatus(request.getStatus().name());
        dto.setApprovedDateTime(request.getApprovedDateTime());
        dto.setApprovedDay(request.getApprovedDay());
        dto.setPaymentCompleted(request.getPaymentCompleted());
        dto.setCreatedAt(request.getCreatedAt());
        dto.setEmailReplies(request.getEmailReplies());
        
        // Convert vehicle to DTO
        com.automobile.automobile_system.dto.VehicleDto vehicleDto = new com.automobile.automobile_system.dto.VehicleDto();
        vehicleDto.setId(request.getVehicle().getId());
        vehicleDto.setVehicleName(request.getVehicle().getVehicleName());
        vehicleDto.setModel(request.getVehicle().getModel());
        vehicleDto.setBrand(request.getVehicle().getBrand());
        vehicleDto.setManufacturingYear(request.getVehicle().getManufacturingYear());
        vehicleDto.setPrice(request.getVehicle().getPrice());
        vehicleDto.setImagePath(request.getVehicle().getImagePath());
        dto.setVehicle(vehicleDto);
        
        return dto;
    }
}

