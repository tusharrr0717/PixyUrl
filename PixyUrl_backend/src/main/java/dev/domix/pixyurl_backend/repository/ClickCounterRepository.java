package dev.domix.pixyurl_backend.repository;

import dev.domix.pixyurl_backend.entity.ClickCounter;
import dev.domix.pixyurl_backend.entity.Url;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ClickCounterRepository extends JpaRepository<ClickCounter,Long> {

      Optional<ClickCounter> findByUrlId(Long urlId);
}
