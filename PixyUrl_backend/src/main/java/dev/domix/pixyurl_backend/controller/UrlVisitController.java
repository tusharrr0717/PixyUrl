package dev.domix.pixyurl_backend.controller;

import dev.domix.pixyurl_backend.entity.Url;
import dev.domix.pixyurl_backend.repository.UrlRepo;
import dev.domix.pixyurl_backend.service.UrlService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/s")
public class UrlVisitController {

    private UrlService urlService;

    public UrlVisitController(UrlService urlService){
        this.urlService = urlService;
    }

    @GetMapping("/{shorturl}")
    public ResponseEntity<String> getUrl(@PathVariable String shorturl, HttpServletRequest request){
        boolean isNew = (boolean) request.getAttribute("newBrowser");
        String longUrl = urlService.visitUrl(shorturl);

        return ResponseEntity.ok().body(longUrl);
    }
}
