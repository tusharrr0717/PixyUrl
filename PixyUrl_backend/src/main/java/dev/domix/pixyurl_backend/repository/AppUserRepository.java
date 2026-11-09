package dev.domix.pixyurl_backend.repository;

import dev.domix.pixyurl_backend.entity.AppUser;
import jakarta.persistence.Entity;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import javax.swing.text.html.Option;
import java.util.Optional;

public interface AppUserRepository extends JpaRepository<AppUser,Long> {

    Optional<AppUser> findByProviderAndProviderSubject(String provider, String providerSubject);
    @EntityGraph(attributePaths = "urlSet")

    Optional<AppUser> findByProviderSubject(String providerSubject);

}
