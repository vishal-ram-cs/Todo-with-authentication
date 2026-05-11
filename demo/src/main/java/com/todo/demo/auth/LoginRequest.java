package com.todo.demo.auth;

import lombok.Data;

@Data
public class LoginRequest {
    private String username;
    private String password;
}
