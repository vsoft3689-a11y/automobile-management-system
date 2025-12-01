package com.automobile.automobile_system.controller;

import com.automobile.automobile_system.dto.VehicleDto;
import com.automobile.automobile_system.service.VehicleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000")
public class VehicleController {

    @Autowired
    private VehicleService vehicleService;

    private static final String UPLOAD_DIR = "uploads/vehicles/";

    @PostMapping(value = "/admin/vehicles", consumes = "multipart/form-data")
    public ResponseEntity<VehicleDto> addVehicle(
            @RequestParam("vehicleName") String vehicleName,
            @RequestParam("model") String model,
            @RequestParam("brand") String brand,
            @RequestParam("manufacturingYear") String manufacturingYearStr,
            @RequestParam("price") String priceStr,
            @RequestParam(value = "image", required = false) MultipartFile image) {
        
        try {
            if (vehicleName == null || vehicleName.trim().isEmpty()) {
                return ResponseEntity.badRequest().build();
            }
            if (model == null || model.trim().isEmpty()) {
                return ResponseEntity.badRequest().build();
            }
            if (brand == null || brand.trim().isEmpty()) {
                return ResponseEntity.badRequest().build();
            }
            
            Integer manufacturingYear = Integer.parseInt(manufacturingYearStr);
            Double price = Double.parseDouble(priceStr);
            
            VehicleDto vehicleDto = new VehicleDto();
            vehicleDto.setVehicleName(vehicleName.trim());
            vehicleDto.setModel(model.trim());
            vehicleDto.setBrand(brand.trim());
            vehicleDto.setManufacturingYear(manufacturingYear);
            vehicleDto.setPrice(price);

            if (image != null && !image.isEmpty()) {
                String imagePath = saveImage(image);
                vehicleDto.setImagePath(imagePath);
            }

            VehicleDto savedVehicle = vehicleService.addVehicle(vehicleDto);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedVehicle);
        } catch (NumberFormatException e) {
            return ResponseEntity.badRequest().build();
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PutMapping(value = "/admin/vehicles/{id}", consumes = "multipart/form-data")
    public ResponseEntity<VehicleDto> updateVehicle(
            @PathVariable Long id,
            @RequestParam(value = "vehicleName", required = false) String vehicleName,
            @RequestParam(value = "model", required = false) String model,
            @RequestParam(value = "brand", required = false) String brand,
            @RequestParam(value = "manufacturingYear", required = false) String manufacturingYearStr,
            @RequestParam(value = "price", required = false) String priceStr,
            @RequestParam(value = "image", required = false) MultipartFile image) {
        
        try {
            VehicleDto existingVehicle = vehicleService.getVehicleById(id);
            
            if (vehicleName != null && !vehicleName.trim().isEmpty()) {
                existingVehicle.setVehicleName(vehicleName.trim());
            }
            if (model != null && !model.trim().isEmpty()) {
                existingVehicle.setModel(model.trim());
            }
            if (brand != null && !brand.trim().isEmpty()) {
                existingVehicle.setBrand(brand.trim());
            }
            if (manufacturingYearStr != null && !manufacturingYearStr.trim().isEmpty()) {
                existingVehicle.setManufacturingYear(Integer.parseInt(manufacturingYearStr));
            }
            if (priceStr != null && !priceStr.trim().isEmpty()) {
                existingVehicle.setPrice(Double.parseDouble(priceStr));
            }
            
            if (image != null && !image.isEmpty()) {
                String imagePath = saveImage(image);
                existingVehicle.setImagePath(imagePath);
            }

            VehicleDto updatedVehicle = vehicleService.updateVehicle(id, existingVehicle);
            return ResponseEntity.ok(updatedVehicle);
        } catch (NumberFormatException e) {
            return ResponseEntity.badRequest().build();
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @DeleteMapping("/admin/vehicles/{id}")
    public ResponseEntity<Void> deleteVehicle(@PathVariable Long id) {
        try {
            vehicleService.deleteVehicle(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            e.printStackTrace();
            throw e; // Let GlobalExceptionHandler handle it
        }
    }

    @GetMapping("/admin/vehicles/{id}")
    public ResponseEntity<VehicleDto> getVehicleById(@PathVariable Long id) {
        VehicleDto vehicle = vehicleService.getVehicleById(id);
        return ResponseEntity.ok(vehicle);
    }

    @GetMapping("/vehicles/public/all")
    public ResponseEntity<List<VehicleDto>> getAllVehicles() {
        List<VehicleDto> vehicles = vehicleService.getAllVehicles();
        return ResponseEntity.ok(vehicles);
    }

    @GetMapping("/vehicles/public/search")
    public ResponseEntity<List<VehicleDto>> searchVehicles(@RequestParam String keyword) {
        List<VehicleDto> vehicles = vehicleService.searchVehicles(keyword);
        return ResponseEntity.ok(vehicles);
    }

    @GetMapping("/vehicles/public/images/{filename:.+}")
    public ResponseEntity<byte[]> getImage(@PathVariable String filename) {
        try {
            Path imagePath = Paths.get(UPLOAD_DIR + filename);
            byte[] imageBytes = Files.readAllBytes(imagePath);
            return ResponseEntity.ok().body(imageBytes);
        } catch (IOException e) {
            return ResponseEntity.notFound().build();
        }
    }

    private String saveImage(MultipartFile image) throws IOException {
        String originalFilename = image.getOriginalFilename();
        if (originalFilename == null || !originalFilename.toLowerCase().endsWith(".jpg")) {
            throw new IllegalArgumentException("Only JPG image files are allowed");
        }

        File uploadDir = new File(UPLOAD_DIR);
        if (!uploadDir.exists()) {
            uploadDir.mkdirs();
        }

        String uniqueFilename = UUID.randomUUID().toString() + "_" + originalFilename;
        Path filePath = Paths.get(UPLOAD_DIR + uniqueFilename);
        Files.write(filePath, image.getBytes());

        return uniqueFilename;
    }
}

