package com.shreyash.GoFood.repository;

import com.shreyash.GoFood.model.Cart;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CartRepository extends JpaRepository<Cart, Long> {


    public Cart findByCustomerId(Long customerId);

}
