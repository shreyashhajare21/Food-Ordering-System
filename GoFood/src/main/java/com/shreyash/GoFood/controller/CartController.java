package com.shreyash.GoFood.controller;

import com.shreyash.GoFood.model.Cart;
import com.shreyash.GoFood.model.CartItem;
import com.shreyash.GoFood.model.User;
import com.shreyash.GoFood.request.AddCartItemRequest;
import com.shreyash.GoFood.request.UpdateCartItemRequest;
import com.shreyash.GoFood.service.CartService;
import com.shreyash.GoFood.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class CartController {

    @Autowired
    private CartService cartService;

    @Autowired
    private UserService userService;

    @PostMapping("/cart/add")
    public ResponseEntity<CartItem> addItemToCart(@RequestBody AddCartItemRequest req,
                                                  @RequestHeader("Authorization") String jwt) throws Exception {

        CartItem item = cartService.addItemToCart(req, jwt);

        return new ResponseEntity<>(item, HttpStatus.CREATED);
    }

    @PutMapping("/cart-item/update")
    public ResponseEntity<CartItem> updateCartItemQuantity(@RequestBody UpdateCartItemRequest req,
                                                            @RequestHeader(value = "Authorization", required = false) String jwt) throws Exception {

        CartItem item = cartService.updateCartItem(req.getCartItemId(), req.getQuantity());

        return new ResponseEntity<>(item, HttpStatus.OK);
    }

    @DeleteMapping("/cart-item/{id}/remove")
    public ResponseEntity<Cart> removeCartItem(@PathVariable Long id,
                                               @RequestHeader("Authorization") String jwt) throws Exception {

        Cart cart = cartService.removeItemFromCart(id, jwt);

        return new ResponseEntity<>(cart, HttpStatus.OK);
    }

    @PutMapping("/cart-item/clear")
    public ResponseEntity<Cart> clearCart(@RequestHeader("Authorization") String jwt) throws Exception {

        Cart cart = cartService.clearCart(userService.findUserByJwtToken(jwt).getId());

        return new ResponseEntity<>(cart, HttpStatus.OK);
    }

    @GetMapping("/cart")
    public ResponseEntity<Cart> findUserCart(@RequestHeader("Authorization") String jwt) throws Exception {

        Cart cart = cartService.findCartByUserId(userService.findUserByJwtToken(jwt).getId());

        return new ResponseEntity<>(cart, HttpStatus.OK);
    }
}
