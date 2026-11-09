package dev.domix.pixyurl_backend.controller;

import dev.domix.pixyurl_backend.dto.UrlRequestDto;
import dev.domix.pixyurl_backend.dto.UrlResponseDto;
import dev.domix.pixyurl_backend.entity.Url;
import dev.domix.pixyurl_backend.entity.UrlView;
import dev.domix.pixyurl_backend.service.UrlService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/url")
public class UrlController {

    private UrlService urlService;
    public UrlController(UrlService urlService){
        this.urlService = urlService;
    }

    @PostMapping("/shorten")
    public String createUrl(@RequestBody UrlRequestDto urldto,@AuthenticationPrincipal OidcUser principal){
        String shortUrl = urlService.createUrl(urldto.getLongUrl(),principal.getSubject());
        return "short_url: "+"http://localhost:8080/s/"+shortUrl;
    }
    @GetMapping("/getAll")
    public ResponseEntity<List<UrlResponseDto>> getAllUrl(@AuthenticationPrincipal OidcUser principal){
        List <UrlResponseDto> listOfUrls = urlService.fetchAllUrls(principal.getSubject());

        return ResponseEntity.ok().body(listOfUrls);
    }





}
