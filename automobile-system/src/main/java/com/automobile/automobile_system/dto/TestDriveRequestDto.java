package com.automobile.automobile_system.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class TestDriveRequestDto {
    
    private Long id;
    
    @NotBlank(message = "Name is required")
    private String name;
    
    @NotBlank(message = "Email is required")
    @Email(message = "Email should be valid")
    private String email;
    
    @NotNull(message = "Date selection is required")
    private LocalDate selectedDate;
    
    private Long vehicleId;
    private Long userId;
    private String status;
    private LocalDateTime approvedDateTime;
    private String approvedDay;
    private Boolean paymentCompleted;
    private LocalDateTime createdAt;
    private String emailReplies;
    private VehicleDto vehicle;
    
    public TestDriveRequestDto() {
    }
    
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getName() {
        return name;
    }
    
    public void setName(String name) {
        this.name = name;
    }
    
    public String getEmail() {
        return email;
    }
    
    public void setEmail(String email) {
        this.email = email;
    }
    
    public LocalDate getSelectedDate() {
        return selectedDate;
    }
    
    public void setSelectedDate(LocalDate selectedDate) {
        this.selectedDate = selectedDate;
    }
    
    public Long getVehicleId() {
        return vehicleId;
    }
    
    public void setVehicleId(Long vehicleId) {
        this.vehicleId = vehicleId;
    }
    
    public Long getUserId() {
        return userId;
    }
    
    public void setUserId(Long userId) {
        this.userId = userId;
    }
    
    public String getStatus() {
        return status;
    }
    
    public void setStatus(String status) {
        this.status = status;
    }
    
    public LocalDateTime getApprovedDateTime() {
        return approvedDateTime;
    }
    
    public void setApprovedDateTime(LocalDateTime approvedDateTime) {
        this.approvedDateTime = approvedDateTime;
    }
    
    public String getApprovedDay() {
        return approvedDay;
    }
    
    public void setApprovedDay(String approvedDay) {
        this.approvedDay = approvedDay;
    }
    
    public Boolean getPaymentCompleted() {
        return paymentCompleted;
    }
    
    public void setPaymentCompleted(Boolean paymentCompleted) {
        this.paymentCompleted = paymentCompleted;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public String getEmailReplies() {
        return emailReplies;
    }
    
    public void setEmailReplies(String emailReplies) {
        this.emailReplies = emailReplies;
    }
    
    public VehicleDto getVehicle() {
        return vehicle;
    }
    
    public void setVehicle(VehicleDto vehicle) {
        this.vehicle = vehicle;
    }
}

