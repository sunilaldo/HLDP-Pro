package com.hldp.backend.controller;

import com.hldp.backend.dto.LoginRequest;
import com.hldp.backend.entity.GrowSellListing;
import com.hldp.backend.entity.Vendor;
import com.hldp.backend.repository.GrowSellRepository;
import com.hldp.backend.repository.VendorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/vendor")
@CrossOrigin(origins = "*")
public class VendorController {

    @Autowired
    private VendorRepository vendorRepository;

    @Autowired
    private GrowSellRepository growListingRepository;

    @PostMapping("/login")
    public ResponseEntity<?> vendorLogin(@RequestBody LoginRequest request) {
        Vendor vendor = vendorRepository.findByEmail(request.getEmail());
        if (vendor != null && vendor.getPassword().equals(request.getPassword())) {
            return ResponseEntity.ok(vendor);
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid vendor credentials");
    }

    // Step 5: Get grow listings where approvedVendorId is null
    @GetMapping("/grow-listings")
    public List<GrowSellListing> getGrowListings() {
        return growListingRepository.findByApprovedVendorIdIsNull();
    }

    // Step 6: Accept Listing API
    @PutMapping("/accept/{id}")
    public GrowSellListing acceptListing(@PathVariable Long id) {
        Optional<GrowSellListing> optional = growListingRepository.findById(id);
        if (optional.isEmpty()) {
            throw new RuntimeException("Listing not found");
        }
        GrowSellListing listing = optional.get();
        
        // Hardcoded approvedVendorId = 1 as per user request Step 6
        listing.setApprovedVendorId(1L);
        listing.setStatus("approved");
        
        return growListingRepository.save(listing);
    }
}
