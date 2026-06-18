package com.hldp.backend.controller;

import com.hldp.backend.entity.Review;
import com.hldp.backend.repository.ReviewRepository;
import com.hldp.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "*")
public class ReviewController {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private UserRepository userRepository;

    @PostMapping
    public Review addReview(@RequestBody Review review) {
        return reviewRepository.save(review);
    }

    @GetMapping("/{productId}")
    public List<Review> getReviewsByProduct(@PathVariable Long productId) {
        List<Review> reviews = reviewRepository.findByProductId(productId);
        // Populate user name for display if possible
        return reviews.stream().map(r -> {
            userRepository.findById(r.getUserId()).ifPresent(u -> r.setUserName(u.getName()));
            return r;
        }).collect(Collectors.toList());
    }
}
