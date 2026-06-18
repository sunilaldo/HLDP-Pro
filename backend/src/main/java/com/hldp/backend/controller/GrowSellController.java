package com.hldp.backend.controller;

import com.hldp.backend.entity.GrowSellListing;
import com.hldp.backend.repository.GrowSellRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/grow-sell")
@CrossOrigin(origins = "*")
public class GrowSellController {

    @Autowired
    private com.hldp.backend.service.GrowSellService growSellService;

    @Autowired
    private GrowSellRepository repository;

    // POST /api/grow-sell/grow-listing — Submit new listing
    @PostMapping("/grow-listing")
    public ResponseEntity<?> addListing(
            @RequestParam("product_name") String productName,
            @RequestParam("category") String category,
            @RequestParam("quantity") String quantity,
            @RequestParam("description") String description,
            @RequestParam("email") String email,
            @RequestParam("phone") String phone,
            @RequestParam("name") String name,
            @RequestParam("location") String location,
            @RequestParam(value = "image", required = false) MultipartFile image
    ) {
        System.out.println("Product: " + productName);
        System.out.println("Email: " + email);
        
        Map<String, String> result = growSellService.addListing(
                productName, category, quantity, description, email, phone, name, location, image
        );

        if (result.containsKey("error")) {
            return ResponseEntity.status(500).body(result.get("error"));
        }
        
        return ResponseEntity.ok(result.get("message"));
    }

    // GET /api/grow-sell/pending — All pending listings for Vendor Dashboard
    @GetMapping("/pending")
    public ResponseEntity<List<GrowSellListing>> getPendingListings() {
        return ResponseEntity.ok(repository.findByStatusOrderByCreatedAtDesc("pending"));
    }

    // GET /api/grow-sell/my-listings?phone=xxx — Listings by grower phone
    @GetMapping("/my-listings")
    public ResponseEntity<List<GrowSellListing>> getMyListings(@RequestParam String phone) {
        return ResponseEntity.ok(repository.findByPhoneOrderByCreatedAtDesc(phone));
    }

    // PUT /api/grow-sell/approve/{id} — Vendor accepts an offer (first-come, first-served)
    @PutMapping("/approve/{id}")
    public ResponseEntity<?> approveListing(@PathVariable Long id,
                                             @RequestParam(required = false) Long vendorId) {
        Optional<GrowSellListing> optional = repository.findById(id);
        if (optional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        GrowSellListing listing = optional.get();
        if ("approved".equals(listing.getStatus())) {
            return ResponseEntity.badRequest()
                    .body("This listing has already been approved by another vendor.");
        }
        listing.setStatus("approved");
        listing.setApprovedVendorId(vendorId);
        return ResponseEntity.ok(repository.save(listing));
    }
}
