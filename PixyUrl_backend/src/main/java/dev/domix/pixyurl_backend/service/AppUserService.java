package dev.domix.pixyurl_backend.service;

import dev.domix.pixyurl_backend.entity.AppUser;
import dev.domix.pixyurl_backend.repository.AppUserRepository;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class AppUserService {
    private final AppUserRepository appUserRepository;

    public AppUserService(AppUserRepository appUserRepository) {
        this.appUserRepository = appUserRepository;
    }

    @Transactional
    public AppUser registerOrUpdate(String provider, OidcUser oidcUser) {
        String subject = oidcUser.getSubject();
        String name = oidcUser.getClaimAsString("name");
        String email = oidcUser.getClaimAsString("email");
        Optional<AppUser> existingUser = appUserRepository.findByProviderAndProviderSubject(provider, subject);
        if (existingUser.isPresent()) {
            AppUser user = existingUser.get();
            user.setName(name);
            user.setEmail(email);
            return user;
        }
        AppUser user = new AppUser(name, "USER", email, provider, subject);

        return appUserRepository.save(user);
    }

    public Optional<AppUser> findByProviderAndSubject(
            String provider,
            String subject
    ) {
        return appUserRepository
                .findByProviderAndProviderSubject(
                        provider,
                        subject
                );

    }
}
