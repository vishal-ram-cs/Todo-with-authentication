package com.todo.demo.auth;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class AuthResponseDto {
    private String message;
    private LocalDateTime timeStamp;
}
