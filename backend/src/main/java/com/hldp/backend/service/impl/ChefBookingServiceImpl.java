package com.hldp.backend.service.impl;

import com.hldp.backend.entity.ChefBooking;
import com.hldp.backend.entity.User;
import com.hldp.backend.repository.ChefBookingRepository;
import com.hldp.backend.repository.UserRepository;
import com.hldp.backend.service.ChefBookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ChefBookingServiceImpl implements ChefBookingService {

    @Autowired
    private ChefBookingRepository chefBookingRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public ChefBooking createBooking(Long userId, ChefBooking booking) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        booking.setUser(user);
        booking.setStatus("Booked");
        return chefBookingRepository.save(booking);
    }

    @Override
    public List<ChefBooking> getUserBookings(Long userId) {
        return chefBookingRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    @Override
    public List<ChefBooking> getAllBookings() {
        return chefBookingRepository.findAllByOrderByCreatedAtDesc();
    }

    @Override
    public ChefBooking updateBookingStatus(Long id, String status) {
        ChefBooking booking = chefBookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));
        
        booking.setStatus(status);
        return chefBookingRepository.save(booking);
    }
}
