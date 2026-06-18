package com.hldp.backend.service;

import com.hldp.backend.dto.OrderItemDto;
import com.hldp.backend.dto.OrderRequest;
import com.hldp.backend.entity.*;
import com.hldp.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private GroceryStoreRepository groceryStoreRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Transactional
    public Order placeOrder(OrderRequest orderRequest, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Order order = new Order();
        order.setUser(user);

        if (orderRequest.getRestaurantId() != null) {
            Restaurant restaurant = restaurantRepository.findById(orderRequest.getRestaurantId())
                    .orElseThrow(() -> new RuntimeException("Restaurant not found"));
            order.setRestaurant(restaurant);
        }

        if (orderRequest.getStoreId() != null) {
            GroceryStore store = groceryStoreRepository.findById(orderRequest.getStoreId())
                    .orElseThrow(() -> new RuntimeException("Store not found"));
            order.setStore(store);
        }

        BigDecimal totalAmount = BigDecimal.ZERO;
        for (OrderItemDto itemDto : orderRequest.getItems()) {
            totalAmount = totalAmount.add(itemDto.getPrice().multiply(new BigDecimal(itemDto.getQuantity())));
        }
        order.setTotalAmount(totalAmount);
        order.setStatus(OrderStatus.PENDING);
        order.setPaymentStatus(PaymentStatus.PENDING);

        Order savedOrder = orderRepository.save(order);

        for (OrderItemDto itemDto : orderRequest.getItems()) {
            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(savedOrder);
            orderItem.setItemId(itemDto.getItemId());
            orderItem.setItemType(itemDto.getItemType());
            orderItem.setQuantity(itemDto.getQuantity());
            orderItem.setPrice(itemDto.getPrice());
            orderItemRepository.save(orderItem);
        }

        // Mock Payment Record
        Payment payment = new Payment();
        payment.setOrder(savedOrder);
        payment.setAmount(totalAmount);
        payment.setPaymentMethod(orderRequest.getPaymentMethod());
        payment.setTransactionId("MOCK_TXN_" + System.currentTimeMillis());
        payment.setStatus(PaymentStatus.SUCCESS);
        paymentRepository.save(payment);

        savedOrder.setPaymentStatus(PaymentStatus.COMPLETED);
        return orderRepository.save(savedOrder);
    }

    public List<Order> getUserOrders(Long userId) {
        return orderRepository.findByUserId(userId);
    }

    public Order getOrderDetails(Long orderId) {
        return orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));
    }
}
