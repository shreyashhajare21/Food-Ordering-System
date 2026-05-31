package com.shreyash.GoFood.repository;

import com.shreyash.GoFood.model.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CategoryRepository extends JpaRepository<Category, Long> {

    List<Category> findByRestaurant_Id(Long restaurantId);
}