package com.automobile.automobile_system.service;

import com.automobile.automobile_system.dto.ContactDto;
import com.automobile.automobile_system.entity.Contact;
import com.automobile.automobile_system.repository.ContactRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class ContactService {

    @Autowired
    private ContactRepository contactRepository;

    @Autowired
    private EmailService emailService;

    public ContactDto createContact(ContactDto contactDto) {
        Contact contact = new Contact();
        contact.setName(contactDto.getName());
        contact.setEmail(contactDto.getEmail());
        contact.setSubject(contactDto.getSubject());
        contact.setMessage(contactDto.getMessage());

        Contact savedContact = contactRepository.save(contact);
        
        // Send notification to admin
        emailService.sendContactNotification(savedContact);
        
        return convertToDto(savedContact);
    }

    public List<ContactDto> getAllContacts() {
        return contactRepository.findAllByOrderByCreatedAtDesc().stream()
            .map(this::convertToDto)
            .collect(Collectors.toList());
    }

    public ContactDto markAsRead(Long id) {
        Contact contact = contactRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Contact not found with id: " + id));
        contact.setIsRead(true);
        Contact updatedContact = contactRepository.save(contact);
        return convertToDto(updatedContact);
    }

    private ContactDto convertToDto(Contact contact) {
        ContactDto dto = new ContactDto();
        dto.setId(contact.getId());
        dto.setName(contact.getName());
        dto.setEmail(contact.getEmail());
        dto.setSubject(contact.getSubject());
        dto.setMessage(contact.getMessage());
        dto.setCreatedAt(contact.getCreatedAt());
        dto.setIsRead(contact.getIsRead());
        return dto;
    }
}

