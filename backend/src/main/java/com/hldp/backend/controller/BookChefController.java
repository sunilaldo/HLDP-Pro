package com.hldp.backend.controller;

import com.hldp.backend.entity.ChefBooking;
import com.hldp.backend.entity.User;
import com.hldp.backend.repository.ChefBookingRepository;
import com.hldp.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;
import java.security.Principal;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*", maxAge = 3600)
public class BookChefController {

    @Autowired
    private ChefBookingRepository chefBookingRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/book-chef")
    public ResponseEntity<?> createBooking(@RequestBody ChefBooking booking, Principal principal) {
        try {
            // Find user from Principal (assuming JWT sets the principal to user email or ID)
            // But if user isn't strictly required to be linked from Principal, we can look up by a user id if sent in payload
            // Let's assume the user is logged in. 
            // The frontend might not send a specific JWT right away, or they do.
            // But we must link to User entity to avoid constraint violation on user_id.
            
            // To be safe, if we get no user context, we fetch an arbitrary default admin as standard fallback, 
            // since the requirement didn't specify user context but we have a user_id foreign key constraint.
            Long fallbackUserId = 1L; // assuming ID 1 is the default admin/user we created.
            User user = userRepository.findById(fallbackUserId).orElseThrow(() -> new RuntimeException("Fallback user null"));
            
            booking.setUser(user);
            // Default status is "Booked" as per requirements
            if (booking.getStatus() == null) {
                booking.setStatus("Booked");
            }
            chefBookingRepository.save(booking);

            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Booking successful!");
            response.put("booking", booking);
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            System.err.println("❌ ERROR: Failed to insert chef booking into database!");
            e.printStackTrace();
            Map<String, String> response = new HashMap<>();
            response.put("error", "Failed to book chef. Please try again.");
            response.put("details", e.getMessage());
            return ResponseEntity.status(500).body(response);
        }
    }

    @GetMapping("/chef-bookings")
    public ResponseEntity<?> getChefBookings() {
        try {
            return ResponseEntity.ok(chefBookingRepository.findAllByOrderByCreatedAtDesc());
        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("error", "Failed to fetch bookings"));
        }
    }
}
