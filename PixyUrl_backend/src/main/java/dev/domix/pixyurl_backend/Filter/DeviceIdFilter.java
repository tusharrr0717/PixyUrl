package dev.domix.pixyurl_backend.Filter;
import jakarta.servlet.*;
import jakarta.servlet.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;
import java.util.UUID;

@Component
public class DeviceIdFilter extends OncePerRequestFilter {

    private static final String COOKIE_NAME = "device_id";

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain chain)
            throws ServletException, IOException {

        String deviceId = null;

        // 1. Look for the cookie
        if (request.getCookies() != null) {
            for (Cookie c : request.getCookies()) {
                if (COOKIE_NAME.equals(c.getName())) {
                    deviceId = c.getValue();
                    break;
                }
            }
        }

        // 2. If not found, this is a NEW browser
        if (deviceId == null) {
            deviceId = UUID.randomUUID().toString();

            Cookie cookie = new Cookie(COOKIE_NAME, deviceId);
            cookie.setHttpOnly(true);          // JavaScript cannot read it (safer)
            cookie.setSecure(true);            // only sent over HTTPS (use false on localhost http)
            cookie.setPath("/");
            cookie.setMaxAge(60 * 60 * 24 * 365); // 1 year
            response.addCookie(cookie);

            request.setAttribute("newBrowser", true);
        } else {
            request.setAttribute("newBrowser", false);
        }

        request.setAttribute("deviceId", deviceId);
        chain.doFilter(request, response);
    }
}