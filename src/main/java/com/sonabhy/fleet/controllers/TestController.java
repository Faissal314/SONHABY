package com.sonabhy.fleet.controllers;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/test")
public class TestController {
    @GetMapping
    public Object test() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null) return "No Auth";
        return auth.getAuthorities();
    }
}
