package dev.domix.pixyurl_backend.controller;

import dev.domix.pixyurl_backend.service.AppUserService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.CrossOrigin;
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
        return "login using: http://pixyurl.onrender.com/oauth2/authorization/google";
    }

    @GetMapping("/profile")
    public String profile(){
        return """
                short url using https://pixyurl.onrender.com/api/url/shorten\n   
                get all url using https://pixyurl.onrender.com/api/url/getAll
                """;
    }

    @GetMapping("/me")
    public Boolean me(@AuthenticationPrincipal OidcUser principal){
        if(principal==null){
            return false;
        }
        return true;
    }

    @GetMapping("/getuser")
    public String getUserName(@AuthenticationPrincipal OidcUser principal){
        return principal.getClaimAsString("name");
    }
    @GetMapping("/csrf")
    public CsrfToken csrf(CsrfToken token) {
        return token;
    }

}
