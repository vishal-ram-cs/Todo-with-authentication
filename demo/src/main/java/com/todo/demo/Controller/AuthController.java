package com.todo.demo.Controller;

import com.todo.demo.Jwt.JwtUtil;
import com.todo.demo.User.UserService;
import com.todo.demo.auth.AuthResponseDto;
import com.todo.demo.auth.LoginRequest;
import com.todo.demo.auth.RegisterRequest;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;

@RestController
@RequestMapping("/auth")
public class AuthController {
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;
    private final UserService userService;

    public AuthController(AuthenticationManager authenticationManager, JwtUtil jwtUtil, UserService userService) {
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
        this.userService = userService;
    }

    @PostMapping("/login")
    public String login(@RequestBody LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsername(),
                        request.getPassword()
                )
        );
        String role = authentication.getAuthorities()
                .iterator()
                .next()
                .getAuthority();
        return jwtUtil.generateToken(request.getUsername(), role);

    }

    @PostMapping("/register")
    public AuthResponseDto register(@RequestBody RegisterRequest registerRequest) {

        userService.register(
                registerRequest.getUsername(),
                registerRequest.getPassword()

        );
        return new AuthResponseDto("user is register successfully", LocalDateTime.now());
    }

    @PostMapping("/admin/register")
    public AuthResponseDto adminRegister(@RequestBody RegisterRequest registerRequest) {
        userService.adminRegister(
                registerRequest.getUsername(),
                registerRequest.getPassword()
        );
        return new AuthResponseDto("admin is register successfully", LocalDateTime.now());
    }


}
