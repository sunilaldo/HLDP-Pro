package com.hldp.backend.service;

import com.hldp.backend.entity.ChefBooking;

import java.util.List;

public interface ChefBookingService {
    ChefBooking createBooking(Long userId, ChefBooking booking);
    List<ChefBooking> getUserBookings(Long userId);
    List<ChefBooking> getAllBookings();
    ChefBooking updateBookingStatus(Long id, String status);
}
