package com.automobile.automobile_system.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "test_drive_requests")
public class TestDriveRequest {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters")
    @Column(nullable = false, length = 100)
    private String name;
    
    @NotBlank(message = "Email is required")
    @Email(message = "Email should be valid")
    @Column(nullable = false, length = 100)
    private String email;
    
    @NotNull(message = "Date selection is required")
    @Column(nullable = false)
    private LocalDate selectedDate;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private RequestStatus status;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "vehicle_id", nullable = false)
    private Vehicle vehicle;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @Column
    private LocalDateTime approvedDateTime;
    
    @Column
    private String approvedDay;
    
    @Column
    private Boolean paymentCompleted = false;
    
    @Column
    private LocalDateTime createdAt;
    
    @Column(columnDefinition = "TEXT")
    private String emailReplies;
    
    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        if (status == null) {
            status = RequestStatus.PENDING;
        }
    }
    
    public enum RequestStatus {
        PENDING, APPROVED, REJECTED, PAYMENT_COMPLETED, TEST_DRIVE_ACCEPTED
    }
    
    public TestDriveRequest() {
    }
    
    public TestDriveRequest(String name, String email, LocalDate selectedDate, Vehicle vehicle, User user) {
        this.name = name;
        this.email = email;
        this.selectedDate = selectedDate;
        this.vehicle = vehicle;
        this.user = user;
        this.status = RequestStatus.PENDING;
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
    
    public RequestStatus getStatus() {
        return status;
    }
    
    public void setStatus(RequestStatus status) {
        this.status = status;
    }
    
    public Vehicle getVehicle() {
        return vehicle;
    }
    
    public void setVehicle(Vehicle vehicle) {
        this.vehicle = vehicle;
    }
    
    public User getUser() {
        return user;
    }
    
    public void setUser(User user) {
        this.user = user;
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
}

