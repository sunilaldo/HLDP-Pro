package com.hldp.backend.controller;

import com.hldp.backend.entity.ChefBooking;
import com.hldp.backend.service.ChefBookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookings/chef")
@CrossOrigin(origins = "*", maxAge = 3600)
public class ChefBookingController {

    @Autowired
    private ChefBookingService chefBookingService;

    @PostMapping("/user/{userId}")
    public ResponseEntity<?> createBooking(@PathVariable Long userId, @RequestBody ChefBooking booking) {
        try {
            ChefBooking createdBooking = chefBookingService.createBooking(userId, booking);
            return ResponseEntity.ok(createdBooking);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ChefBooking>> getUserBookings(@PathVariable Long userId) {
        return ResponseEntity.ok(chefBookingService.getUserBookings(userId));
    }

    @GetMapping("/all")
    public ResponseEntity<List<ChefBooking>> getAllBookings() {
        return ResponseEntity.ok(chefBookingService.getAllBookings());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateBookingStatus(@PathVariable Long id, @RequestBody Map<String, String> payload) {
        try {
            String status = payload.get("status");
            ChefBooking updatedBooking = chefBookingService.updateBookingStatus(id, status);
            return ResponseEntity.ok(updatedBooking);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }
}
