package com.automobile.automobile_system.controller;

import com.automobile.automobile_system.dto.ContactDto;
import com.automobile.automobile_system.dto.ContactReplyDto;
import com.automobile.automobile_system.service.ContactService;
import com.automobile.automobile_system.service.EmailService;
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
public class ContactController {

    @Autowired
    private ContactService contactService;

    @Autowired
    private EmailService emailService;

    @PostMapping("/contact/public/submit")
    public ResponseEntity<ContactDto> submitContact(@Valid @RequestBody ContactDto contactDto) {
        ContactDto savedContact = contactService.createContact(contactDto);
        return ResponseEntity.ok(savedContact);
    }

    @GetMapping("/admin/contacts/all")
    public ResponseEntity<List<ContactDto>> getAllContacts() {
        List<ContactDto> contacts = contactService.getAllContacts();
        return ResponseEntity.ok(contacts);
    }

    @PutMapping("/admin/contacts/{id}/read")
    public ResponseEntity<ContactDto> markAsRead(@PathVariable Long id) {
        ContactDto contact = contactService.markAsRead(id);
        return ResponseEntity.ok(contact);
    }

    @PostMapping("/admin/contacts/reply")
    public ResponseEntity<Map<String, String>> replyToContact(@Valid @RequestBody ContactReplyDto replyDto) {
        try {
            emailService.sendContactReply(replyDto.getToEmail(), replyDto.getSubject(), replyDto.getMessage());
            Map<String, String> response = new HashMap<>();
            response.put("message", "Reply sent successfully");
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, String> response = new HashMap<>();
            response.put("error", "Failed to send reply: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
}

