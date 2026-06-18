package com.hldp.backend.service.impl;

import com.hldp.backend.service.GrowSellService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Map;
import java.util.UUID;

@Service
public class GrowSellServiceImpl implements GrowSellService {

    @Autowired
    private com.hldp.backend.repository.GrowSellRepository repository;


    @Override
    public Map<String, String> addListing(
            String productName,
            String category,
            String quantity,
            String description,
            String email,
            String phone,
            String name,
            String location,
            MultipartFile image
    ) {
        System.out.println("Product: " + productName);
        System.out.println("Email: " + email);

        String imageUrl = null;
        if (image != null && !image.isEmpty()) {
            try {
                String uploadDir = "uploads/grow-sell";
                File dir = new File(uploadDir);
                if (!dir.exists()) dir.mkdirs();

                String fileName = UUID.randomUUID() + "_" + image.getOriginalFilename();
                Path filePath = Paths.get(uploadDir + "/" + fileName);
                Files.write(filePath, image.getBytes());
                
                // Store path with leading slash as per user's current DB state
                imageUrl = "/uploads/grow-sell/" + fileName;
                System.out.println("Service: Image saved at " + imageUrl);
            } catch (IOException e) {
                System.err.println("Service: Image upload failed: " + e.getMessage());
                return java.util.Map.of("error", "Image upload failed: " + e.getMessage());
            }
        }

        try {
            // Using JPA Repository as the single source of truth for insertion
            com.hldp.backend.entity.GrowSellListing listing = new com.hldp.backend.entity.GrowSellListing();
            listing.setProductName(productName);
            listing.setCategory(category);
            listing.setQuantity(quantity);
            listing.setDescription(description);
            listing.setEmail(email);
            listing.setPhone(phone);
            listing.setName(name);
            listing.setLocation(location);
            listing.setImageUrl(imageUrl);
            listing.setStatus("pending");

            System.out.println("Service: Attempting to save listing via Repository...");
            repository.save(listing);
            System.out.println("Service: Database insertion success via JPA.");
            
            return java.util.Map.of("message", "Listing created successfully");
        } catch (Exception e) {
            System.err.println("Service: Database error: " + e.getMessage());
            e.printStackTrace();
            return java.util.Map.of("error", "Database error: " + e.getLocalizedMessage());
        }
    }
}
