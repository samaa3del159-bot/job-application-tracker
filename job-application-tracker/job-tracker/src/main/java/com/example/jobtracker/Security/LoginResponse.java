package com.example.jobtracker.Security;

public record LoginResponse(
        String token,
        String tokenType,
        long expiresInSeconds,
        Integer id,
        String username,
        String role
) {
}