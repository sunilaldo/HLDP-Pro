package com.hldp.backend.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;

@Entity
@Table(name = "chef_bookings")
@Data
@NoArgsConstructor
public class ChefBooking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @JsonProperty("chef_id")
    @Column(name = "chef_id")
    private Long chefId;

    @JsonProperty("chef_name")
    @Column(name = "chef_name")
    private String chefName;

    @JsonProperty("customer_name")
    @Column(name = "customer_name")
    private String customerName;

    @JsonProperty("phone")
    @Column(name = "phone")
    private String phone;
    
    @JsonProperty("address")
    @Column(name = "address", columnDefinition = "TEXT")
    private String address;

    @JsonProperty("booking_date")
    @Column(name = "booking_date")
    private LocalDate bookingDate;

    @JsonProperty("booking_time")
    @Column(name = "booking_time")
    private LocalTime bookingTime;

    @JsonProperty("guests")
    @Column(name = "guests")
    private Integer guests;

    @JsonProperty("instructions")
    @Column(name = "instructions", columnDefinition = "TEXT")
    private String instructions;

    @JsonProperty("status")
    @Column(name = "status")
    private String status = "Booked";

    @JsonProperty("created_at")
    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
