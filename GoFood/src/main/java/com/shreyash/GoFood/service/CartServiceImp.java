package com.shreyash.GoFood.service;

import com.shreyash.GoFood.model.*;
import com.shreyash.GoFood.repository.*;
import com.shreyash.GoFood.request.AddCartItemRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class CartServiceImp implements CartService {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private UserService userService;

    @Autowired
    private CartItemRepository cartItemRepository;

    @Autowired
    private FoodService foodService;

    @Override
    public CartItem addItemToCart(AddCartItemRequest request, String jwt) throws Exception {

        User user = userService.findUserByJwtToken(jwt);
        Food food = foodService.findFoodById(request.getFoodId());

        Cart cart = cartRepository.findByCustomerId(user.getId());

        for (CartItem cartItem : cart.getItem()) {
            if (cartItem.getFood().equals(food)) {
                int newQuantity = cartItem.getQuantity() + request.getQuantity();
                return updateCartItem(cartItem.getId(), newQuantity);
            }
        }

        CartItem cartItem = new CartItem();
        cartItem.setFood(food);
        cartItem.setCart(cart);
        cartItem.setQuantity(request.getQuantity());
        cartItem.setIngredients(request.getIngredients());
        cartItem.setTotalPrice(food.getPrice() * request.getQuantity());

        CartItem savedCartItem = cartItemRepository.save(cartItem);
        cart.getItem().add(savedCartItem);

        cartRepository.save(cart);

        return savedCartItem;
    }

    @Override
    public CartItem updateCartItem(Long cartItemId, int quantity) throws Exception {
        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new Exception("Cart item not found"));

        item.setQuantity(quantity);
        item.setTotalPrice(item.getFood().getPrice() * quantity);
        return cartItemRepository.save(item);
    }

    @Override
    public Cart removeItemFromCart(Long cartItemId, String jwt) throws Exception {
        User user = userService.findUserByJwtToken(jwt);
        Cart cart = cartRepository.findByCustomerId(user.getId());

        CartItem item = cartItemRepository.findById(cartItemId)
                .orElseThrow(() -> new Exception("Cart item not found"));

        cart.getItem().remove(item);
        cartItemRepository.delete(item); // delete item from DB

        return cartRepository.save(cart);
    }

    @Override
    public Long calculateCartTotal(Cart cart) {
        return cart.getItem().stream()
                .mapToLong(i -> i.getFood().getPrice() * i.getQuantity())
                .sum();
    }

    @Override
    public Cart findCartById(Long id) throws Exception {
        return cartRepository.findById(id)
                .orElseThrow(() -> new Exception("Cart not found with id: " + id));
    }

    @Override
    public Cart findCartByUserId(Long userId) throws Exception {
        Cart cart = cartRepository.findByCustomerId(userId);
        cart.setTotal(calculateCartTotal(cart));
        return cartRepository.save(cart);
    }

    @Override
    public Cart clearCart(Long userId) throws Exception {
        Cart cart = findCartByUserId(userId);
        cart.getItem().clear();
        return cartRepository.save(cart);
    }
}
