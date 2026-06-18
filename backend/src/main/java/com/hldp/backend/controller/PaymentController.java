package com.hldp.backend.controller;

import com.hldp.backend.entity.Payment;
import com.hldp.backend.entity.PaymentStatus;
import com.hldp.backend.repository.PaymentRepository;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/payment")
public class PaymentController {

    @Value("${razorpay.key.id}")
    private String keyId;

    @Value("${razorpay.key.secret}")
    private String keySecret;

    @Autowired
    private PaymentRepository paymentRepository;

    @PostMapping("/create-order")
    public ResponseEntity<?> createOrder(@RequestParam("amount") double amount) {
        try {
            RazorpayClient razorpay = new RazorpayClient(keyId, keySecret);

            JSONObject orderRequest = new JSONObject();
            orderRequest.put("amount", (int)(amount * 100)); // amount in paise
            orderRequest.put("currency", "INR");
            orderRequest.put("receipt", "txn_" + System.currentTimeMillis());

            Order order = razorpay.orders.create(orderRequest);

            Map<String, Object> response = new HashMap<>();
            response.put("orderId", order.get("id"));
            response.put("amount", order.get("amount"));
            response.put("currency", order.get("currency"));
            response.put("key", keyId);

            return ResponseEntity.ok(response);
        } catch (RazorpayException e) {
            return ResponseEntity.status(500).body("Error creating Razorpay order: " + e.getMessage());
        }
    }

    @PostMapping("/save")
    public ResponseEntity<?> savePayment(@RequestBody Map<String, Object> data) {
        try {
            Payment payment = new Payment();
            payment.setTransactionId((String) data.get("payment_id"));
            
            // Handle amount which might be double or integer
            Object amountObj = data.get("amount");
            if (amountObj instanceof Number) {
                payment.setAmount(new BigDecimal(amountObj.toString()));
            } else {
                payment.setAmount(BigDecimal.ZERO);
            }
            
            payment.setPaymentMethod("RAZORPAY");
            payment.setStatus(PaymentStatus.SUCCESS);
            
            // We could also store order_id from razorpay if we add a column, 
            // but for now we'll use transactionId to store razorpay_payment_id
            
            paymentRepository.save(payment);
            return ResponseEntity.ok(Map.of("message", "Payment saved successfully", "status", "SUCCESS"));
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error saving payment: " + e.getMessage());
        }
    }
}
