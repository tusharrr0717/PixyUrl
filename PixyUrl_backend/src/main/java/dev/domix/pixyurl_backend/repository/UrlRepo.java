package dev.domix.pixyurl_backend.repository;

import dev.domix.pixyurl_backend.dto.UrlResponseDto;
import dev.domix.pixyurl_backend.entity.AppUser;
import dev.domix.pixyurl_backend.entity.Url;
import dev.domix.pixyurl_backend.entity.UrlView;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface UrlRepo extends JpaRepository<Url,Long> {

    @EntityGraph(attributePaths = "clickCounter")
    Optional<Url> findByShortUrl(String shortUrl);


    List<Url> findAllByAppUser(AppUser appUser);
    List<UrlView> findAllBy();

}
