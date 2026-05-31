package com.shreyash.GoFood.repository;

import com.shreyash.GoFood.model.CartItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartItemRepository extends JpaRepository<CartItem,Long> {
}
