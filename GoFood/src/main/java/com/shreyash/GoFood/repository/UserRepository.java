package com.shreyash.GoFood.repository;

import com.shreyash.GoFood.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

public interface UserRepository extends JpaRepository<User, Long> {

    public User findByEmail(String email);

}
