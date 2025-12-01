package com.automobile.automobile_system.service;

import com.automobile.automobile_system.entity.TestDriveRequest;
import com.automobile.automobile_system.entity.User;
import com.automobile.automobile_system.entity.Vehicle;
import com.automobile.automobile_system.exception.ResourceNotFoundException;
import com.automobile.automobile_system.repository.TestDriveRequestRepository;
import com.automobile.automobile_system.repository.UserRepository;
import com.automobile.automobile_system.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Service
@Transactional
public class TestDriveService {

    @Autowired
    private TestDriveRequestRepository testDriveRequestRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EmailService emailService;

    public TestDriveRequest createTestDriveRequest(Long vehicleId, Long userId, String name, String email, LocalDate selectedDate, boolean directBooking) {
        Vehicle vehicle = vehicleRepository.findById(vehicleId)
            .orElseThrow(() -> new ResourceNotFoundException("Vehicle not found with id: " + vehicleId));
        
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));

        TestDriveRequest request = new TestDriveRequest();
        request.setName(name);
        request.setEmail(email);
        request.setSelectedDate(selectedDate);
        request.setVehicle(vehicle);
        request.setUser(user);
        
        if (directBooking) {
            // Direct booking - auto approve and set date/time
            request.setStatus(TestDriveRequest.RequestStatus.APPROVED);
            request.setApprovedDateTime(java.time.LocalDateTime.now().plusDays(1));
            request.setApprovedDay(DayOfWeek.from(selectedDate).name());
        } else {
            request.setStatus(TestDriveRequest.RequestStatus.PENDING);
        }

        TestDriveRequest savedRequest = testDriveRequestRepository.save(request);
        
        if (directBooking) {
            // Send approval email to user
            emailService.sendTestDriveApprovalEmail(savedRequest);
        } else {
            // Notify admin via email
            emailService.sendTestDriveRequestNotification(savedRequest);
        }
        
        return savedRequest;
    }

    public List<TestDriveRequest> getAllTestDriveRequests() {
        return testDriveRequestRepository.findAllByOrderByCreatedAtDesc();
    }

    public List<TestDriveRequest> getUserTestDriveRequests(Long userId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + userId));
        return testDriveRequestRepository.findByUserOrderByCreatedAtDesc(user);
    }

    public TestDriveRequest approveTestDriveRequest(Long requestId, LocalDateTime approvedDateTime, String approvedDay) {
        TestDriveRequest request = testDriveRequestRepository.findById(requestId)
            .orElseThrow(() -> new ResourceNotFoundException("Test drive request not found with id: " + requestId));

        request.setStatus(TestDriveRequest.RequestStatus.APPROVED);
        request.setApprovedDateTime(approvedDateTime);
        request.setApprovedDay(approvedDay);

        TestDriveRequest updatedRequest = testDriveRequestRepository.save(request);
        
        // Send approval email to user
        emailService.sendTestDriveApprovalEmail(updatedRequest);
        
        return updatedRequest;
    }

    public TestDriveRequest completePayment(Long requestId) {
        TestDriveRequest request = testDriveRequestRepository.findById(requestId)
            .orElseThrow(() -> new ResourceNotFoundException("Test drive request not found with id: " + requestId));

        request.setPaymentCompleted(true);
        request.setStatus(TestDriveRequest.RequestStatus.PAYMENT_COMPLETED);

        TestDriveRequest updatedRequest = testDriveRequestRepository.save(request);
        
        // Notify admin about payment completion
        emailService.sendPaymentConfirmationEmail(updatedRequest);
        
        return updatedRequest;
    }

    public TestDriveRequest acceptTestDrive(Long requestId) {
        TestDriveRequest request = testDriveRequestRepository.findById(requestId)
            .orElseThrow(() -> new ResourceNotFoundException("Test drive request not found with id: " + requestId));

        if (!request.getPaymentCompleted()) {
            throw new RuntimeException("Payment must be completed before accepting test drive");
        }

        request.setStatus(TestDriveRequest.RequestStatus.TEST_DRIVE_ACCEPTED);

        TestDriveRequest updatedRequest = testDriveRequestRepository.save(request);
        
        // Send final acceptance email to user
        emailService.sendTestDriveAcceptedEmail(updatedRequest);
        
        return updatedRequest;
    }

    public TestDriveRequest getTestDriveRequestById(Long requestId) {
        return testDriveRequestRepository.findById(requestId)
            .orElseThrow(() -> new ResourceNotFoundException("Test drive request not found with id: " + requestId));
    }
}

