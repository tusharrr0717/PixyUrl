package dev.domix.pixyurl_backend.repository;

import dev.domix.pixyurl_backend.dto.UrlResponseDto;
import dev.domix.pixyurl_backend.entity.Url;
import dev.domix.pixyurl_backend.entity.UrlView;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface UrlRepo extends JpaRepository<Url,Long> {


    Optional<Url> findByShortUrl(String shortUrl);

    List<UrlView> findAllBy();

}
