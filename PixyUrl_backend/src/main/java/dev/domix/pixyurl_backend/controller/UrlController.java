package dev.domix.pixyurl_backend.controller;

import dev.domix.pixyurl_backend.dto.UrlRequestDto;
import dev.domix.pixyurl_backend.dto.UrlResponseDto;
import dev.domix.pixyurl_backend.entity.ClickCounter;
import dev.domix.pixyurl_backend.entity.Url;
import dev.domix.pixyurl_backend.entity.UrlView;
import dev.domix.pixyurl_backend.service.UrlService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.resource.ResourceUrlProvider;

import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/url")
public class UrlController {

    private final ResourceUrlProvider resourceUrlProvider;
    private UrlService urlService;
    public UrlController(UrlService urlService, ResourceUrlProvider resourceUrlProvider){
        this.urlService = urlService;
        this.resourceUrlProvider = resourceUrlProvider;
    }

    @PostMapping("/shorten")
    public String createUrl(@RequestBody UrlRequestDto urldto,@AuthenticationPrincipal OidcUser principal){
        String shortUrl = urlService.createUrl(urldto.getLongUrl(),principal.getSubject());
        return shortUrl;
    }
    @GetMapping("/getAll")
    public ResponseEntity<List<UrlResponseDto>> getAllUrl(@AuthenticationPrincipal OidcUser principal){
        List <UrlResponseDto> listOfUrls = urlService.fetchAllUrls(principal.getSubject());
        System.out.println(listOfUrls);
        return ResponseEntity.ok().body(listOfUrls);
    }

    @GetMapping("/getClicks/{shortUrl}")
    public ResponseEntity<List<Long>> fetchClick(@PathVariable String shortUrl){
           ClickCounter clickCounter = urlService.getClicks("https://pixyurl.onrender.com/s/"+shortUrl);
           List<Long> list = new ArrayList<>();
          list.add( clickCounter.getTotalClick());
           list.add(clickCounter.getUniqueClick());
           return  ResponseEntity.ok().body(list);
    }

    @DeleteMapping("/deleteurl/{shortUrl}")
    public ResponseEntity<Boolean> deleteUrl(@PathVariable String shortUrl){
        Boolean res = urlService.deleteUrl("https://pixyurl.onrender.com/s/"+shortUrl);
        return ResponseEntity.ok().body(res);
    }








}
