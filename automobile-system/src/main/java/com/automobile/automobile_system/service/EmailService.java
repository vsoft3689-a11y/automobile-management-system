package com.automobile.automobile_system.service;

import com.automobile.automobile_system.entity.Contact;
import com.automobile.automobile_system.entity.TestDriveRequest;
import com.automobile.automobile_system.entity.User;
import com.automobile.automobile_system.entity.VehiclePurchase;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendTestDriveRequestNotification(TestDriveRequest request) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo("admin@automobile.com"); // Admin email
            message.setSubject("New Test Drive Request");
            message.setText(String.format(
                "A new test drive request has been received:\n\n" +
                "Name: %s\n" +
                "Email: %s\n" +
                "Vehicle: %s %s\n" +
                "Requested Date: %s\n" +
                "Status: %s\n\n" +
                "Please review and approve the request.",
                request.getName(),
                request.getEmail(),
                request.getVehicle().getBrand(),
                request.getVehicle().getVehicleName(),
                request.getSelectedDate().format(DateTimeFormatter.ofPattern("yyyy-MM-dd")),
                request.getStatus()
            ));
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
        }
    }

    public void sendTestDriveApprovalEmail(TestDriveRequest request) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(request.getEmail());
            message.setSubject("Test Drive Request Approved");
            message.setText(String.format(
                "Dear %s,\n\n" +
                "Your test drive request has been approved!\n\n" +
                "Vehicle: %s %s\n" +
                "Approved Date & Time: %s\n" +
                "Day: %s\n\n" +
                "Please complete the payment to confirm your test drive booking.\n\n" +
                "Thank you!",
                request.getName(),
                request.getVehicle().getBrand(),
                request.getVehicle().getVehicleName(),
                request.getApprovedDateTime().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")),
                request.getApprovedDay()
            ));
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
        }
    }

    public void sendPaymentConfirmationEmail(TestDriveRequest request) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(request.getEmail());
            message.setSubject("Payment Confirmation - Test Drive");
            message.setText(String.format(
                "Dear %s,\n\n" +
                "Your payment has been received successfully!\n\n" +
                "Vehicle: %s %s\n" +
                "Test Drive Date & Time: %s\n" +
                "Day: %s\n\n" +
                "Your test drive is now confirmed. We look forward to seeing you!\n\n" +
                "Thank you!",
                request.getName(),
                request.getVehicle().getBrand(),
                request.getVehicle().getVehicleName(),
                request.getApprovedDateTime().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")),
                request.getApprovedDay()
            ));
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
        }
    }

    public void sendTestDriveAcceptedEmail(TestDriveRequest request) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(request.getEmail());
            message.setSubject("Test Drive Confirmed");
            message.setText(String.format(
                "Dear %s,\n\n" +
                "Your test drive has been confirmed!\n\n" +
                "Vehicle: %s %s\n" +
                "Test Drive Date & Time: %s\n" +
                "Day: %s\n\n" +
                "We are excited to have you test drive this vehicle. Please arrive on time.\n\n" +
                "Thank you!",
                request.getName(),
                request.getVehicle().getBrand(),
                request.getVehicle().getVehicleName(),
                request.getApprovedDateTime().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")),
                request.getApprovedDay()
            ));
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
        }
    }

    public void sendContactNotification(Contact contact) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo("admin@automobile.com"); // Admin email
            message.setSubject("New Contact Form Submission: " + contact.getSubject());
            message.setText(String.format(
                "A new contact form submission has been received:\n\n" +
                "Name: %s\n" +
                "Email: %s\n" +
                "Subject: %s\n" +
                "Message: %s\n\n" +
                "Submitted at: %s",
                contact.getName(),
                contact.getEmail(),
                contact.getSubject(),
                contact.getMessage(),
                contact.getCreatedAt().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm"))
            ));
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
        }
    }

    public void sendPasswordResetEmail(User user, String token) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(user.getEmail());
            message.setSubject("Password Reset Request");
            String resetLink = "http://localhost:3000/reset-password?token=" + token;
            message.setText(String.format(
                "Dear %s,\n\n" +
                "You have requested to reset your password.\n\n" +
                "Please click on the following link to reset your password:\n" +
                "%s\n\n" +
                "This link will expire in 24 hours.\n\n" +
                "If you did not request this, please ignore this email.\n\n" +
                "Thank you!",
                user.getName(),
                resetLink
            ));
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
        }
    }

    public void sendContactReply(String toEmail, String subject, String message) {
        try {
            SimpleMailMessage mailMessage = new SimpleMailMessage();
            mailMessage.setTo(toEmail);
            mailMessage.setSubject("Re: " + subject);
            mailMessage.setText(message);
            mailSender.send(mailMessage);
        } catch (Exception e) {
            System.err.println("Error sending contact reply: " + e.getMessage());
        }
    }

    public void sendVehiclePurchaseConfirmation(String email, String name, String vehicleName, String brand, String model, Double price) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(email);
            message.setSubject("Vehicle Purchase Confirmation");
            message.setText(String.format(
                "Dear %s,\n\n" +
                "Thank you for your purchase!\n\n" +
                "Your payment has been successfully processed.\n\n" +
                "Purchase Details:\n" +
                "Vehicle: %s %s\n" +
                "Model: %s\n" +
                "Price: $%.2f\n\n" +
                "We will contact you shortly regarding the delivery process.\n\n" +
                "Thank you for choosing us!\n\n" +
                "Best regards,\n" +
                "Automobile System Team",
                name,
                brand,
                vehicleName,
                model,
                price
            ));
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Error sending purchase confirmation: " + e.getMessage());
        }
    }

    public void sendPurchaseRequestNotification(VehiclePurchase purchase) {
        try {
            // Send notification to admin
            SimpleMailMessage adminMessage = new SimpleMailMessage();
            adminMessage.setTo("admin@automobile.com"); // Admin email
            adminMessage.setSubject("New Vehicle Purchase Request");
            adminMessage.setText(String.format(
                "A new vehicle purchase request has been received:\n\n" +
                "Customer Name: %s\n" +
                "Customer Email: %s\n" +
                "Vehicle: %s %s\n" +
                "Model: %s\n" +
                "Price: $%.2f\n" +
                "Request Date: %s\n\n" +
                "Please review and respond to the customer.",
                purchase.getName(),
                purchase.getEmail(),
                purchase.getVehicle().getBrand(),
                purchase.getVehicle().getVehicleName(),
                purchase.getVehicle().getModel(),
                purchase.getVehicle().getPrice(),
                purchase.getPurchaseDate().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm"))
            ));
            mailSender.send(adminMessage);
            
            // Send confirmation to user with purchase details
            SimpleMailMessage userMessage = new SimpleMailMessage();
            userMessage.setTo(purchase.getEmail());
            userMessage.setSubject("Purchase Request Received - " + purchase.getVehicle().getVehicleName());
            userMessage.setText(String.format(
                "Dear %s,\n\n" +
                "Thank you for your purchase request!\n\n" +
                "Your purchase request has been received and is being reviewed by our team.\n\n" +
                "Purchase Request Details:\n" +
                "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n" +
                "Request ID: #%d\n" +
                "Vehicle: %s %s\n" +
                "Model: %s\n" +
                "Manufacturing Year: %d\n" +
                "Price: $%.2f\n" +
                "Request Date: %s\n" +
                "Status: %s\n" +
                "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n" +
                "Our admin team will review your request and contact you shortly via email.\n\n" +
                "You can also check the status of your purchase request in your user dashboard.\n\n" +
                "Thank you for choosing us!\n\n" +
                "Best regards,\n" +
                "Automobile System Team",
                purchase.getName(),
                purchase.getId(),
                purchase.getVehicle().getBrand(),
                purchase.getVehicle().getVehicleName(),
                purchase.getVehicle().getModel(),
                purchase.getVehicle().getManufacturingYear(),
                purchase.getVehicle().getPrice(),
                purchase.getPurchaseDate().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")),
                purchase.getStatus()
            ));
            mailSender.send(userMessage);
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
        }
    }

    public void sendPurchaseReplyEmail(VehiclePurchase purchase, String replyMessage) {
        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setTo(purchase.getEmail());
            message.setSubject("Re: Vehicle Purchase Request - " + purchase.getVehicle().getVehicleName());
            message.setText(String.format(
                "Dear %s,\n\n" +
                "Thank you for your interest in purchasing our vehicle.\n\n" +
                "Vehicle: %s %s\n" +
                "Model: %s\n" +
                "Price: $%.2f\n\n" +
                "Admin Reply:\n%s\n\n" +
                "We will contact you shortly to proceed with the purchase.\n\n" +
                "Thank you!\n" +
                "Automobile System Team",
                purchase.getName(),
                purchase.getVehicle().getBrand(),
                purchase.getVehicle().getVehicleName(),
                purchase.getVehicle().getModel(),
                purchase.getVehicle().getPrice(),
                replyMessage
            ));
            mailSender.send(message);
        } catch (Exception e) {
            System.err.println("Error sending email: " + e.getMessage());
        }
    }
}

