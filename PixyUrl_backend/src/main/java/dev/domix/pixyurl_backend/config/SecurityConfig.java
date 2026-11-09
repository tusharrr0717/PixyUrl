package dev.domix.pixyurl_backend.config;

import dev.domix.pixyurl_backend.service.CustomOidcUserService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity, CustomOidcUserService oidcUserService, CustomOidcUserService customOidcUserService){
        httpSecurity.csrf(csrf->csrf.disable())
                .authorizeHttpRequests(auth-> auth.requestMatchers("/api/appuser/home","/s/**")
                        .permitAll()
                        .anyRequest().authenticated())
                .oauth2Login(oauth-> oauth.userInfoEndpoint(userInfoEndpointConfig -> userInfoEndpointConfig.oidcUserService(customOidcUserService))
                        .defaultSuccessUrl("/api/appuser/profile",true));
        return httpSecurity.build();
    }
}
