package dev.domix.pixyurl_backend.controller;

import dev.domix.pixyurl_backend.entity.Url;
import dev.domix.pixyurl_backend.repository.UrlRepo;
import dev.domix.pixyurl_backend.service.UrlService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.hibernate.id.uuid.UuidGenerator;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.UUID;

@RestController
@RequestMapping("/s")
public class UrlVisitController {

    private UrlService urlService;

    public UrlVisitController(UrlService urlService){
        this.urlService = urlService;
    }

    @GetMapping("/{shorturl}")
    public void getUrl(@CookieValue(name = "deviceId", required = false) String deviceId,
                                         @CookieValue(name = "visitorId", required = false) String urlCode,
                                         @PathVariable String shorturl, HttpServletRequest request,
                                         HttpServletResponse response) throws IOException {
        Cookie cookie;
        if(deviceId==null){
            deviceId = UUID.randomUUID().toString();
            cookie = new Cookie("deviceId", deviceId);
            cookie.setMaxAge(60 * 60 * 24 * 365);
            cookie.setPath("/");
            cookie.setHttpOnly(true);
            response.addCookie(cookie);
        }
        System.out.println("device id: "+deviceId);
        System.out.println("short url"+shorturl);
        String longUrl = urlService.visitUrl(shorturl,shorturl,deviceId);

        response.sendRedirect(longUrl);

    }
}
