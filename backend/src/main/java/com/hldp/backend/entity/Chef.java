package com.hldp.backend.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "chefs")
@Data
@NoArgsConstructor
public class Chef {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "chef_id")
    private Long id;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "email", unique = true)
    private String email;

    @Column(name = "phone_number")
    private String phone;

    @Column(name = "password")
    private String password;

    @Column(name = "location")
    private String location;

    @Column(name = "special_dish")
    private String specialDish;

    @Column(name = "cuisine")
    private String cuisine;

    @Column(name = "experience_years")
    private Integer experienceYears;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "known_dishes", columnDefinition = "TEXT")
    private String knownDishes;

    @Column(name = "image_url")
    private String imageUrl;

    @Column(name = "availability_status")
    private String availabilityStatus = "AVAILABLE";

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
}
