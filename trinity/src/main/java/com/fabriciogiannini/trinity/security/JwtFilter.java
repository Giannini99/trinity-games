package com.fabriciogiannini.trinity.security;

import com.fabriciogiannini.trinity.service.JwtService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JwtFilter extends OncePerRequestFilter {

    private final JwtService jwtService;

    public JwtFilter(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        String path = request.getServletPath();
        String method = request.getMethod();

        return path.startsWith("/auth/")
                || (path.equals("/users") && method.equals("POST"))
                || path.startsWith("/h2-console")
                || (path.startsWith("/produtos") && method.equals("GET"))
                || (path.startsWith("/categorias") && method.equals("GET"));
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {

        String authHeader = request.getHeader("Authorization");

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        String token = authHeader.replace("Bearer ", "");

        try {
            String username = jwtService.validateToken(token);

            String role = jwtService.extractRole(token);

            var authority = new org.springframework.security.core.authority.SimpleGrantedAuthority("ROLE_" + role);

            var auth = new org.springframework.security.authentication.UsernamePasswordAuthenticationToken(
                    username,
                    null,
                    java.util.List.of(authority)
            );

            SecurityContextHolder.getContext().setAuthentication(auth);

        } catch (Exception e) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            return;
        }

        filterChain.doFilter(request, response);
    }
}