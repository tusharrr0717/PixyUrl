package dev.domix.pixyurl_backend.controller;

import dev.domix.pixyurl_backend.service.AppUserService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/appuser")
public class AppUserController {
    private AppUserService appUserService;
    public AppUserController(AppUserService appUserService){
        this.appUserService = appUserService;
    }

    @GetMapping("/home")
    public String home(){
        return "login using: http://localhost:8080/oauth2/authorization/google";
    }

    @GetMapping("/profile")
    public String profile(){
        return """
                short url using http://localhost:8080/api/url/shorten\n   
                get all url using http://localhost:8080/api/url/getAll
                """;
    }

}
