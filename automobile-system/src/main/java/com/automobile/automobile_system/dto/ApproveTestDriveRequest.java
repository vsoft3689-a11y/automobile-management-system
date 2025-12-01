package com.automobile.automobile_system.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

public class ApproveTestDriveRequest {
    
    @NotNull(message = "Approved date and time is required")
    private LocalDateTime approvedDateTime;
    
    @NotBlank(message = "Approved day is required")
    private String approvedDay;
    
    public ApproveTestDriveRequest() {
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
}

