package dev.domix.pixyurl_backend.repository;

import dev.domix.pixyurl_backend.entity.ClickCounter;
import dev.domix.pixyurl_backend.entity.Url;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.Optional;

public interface ClickCounterRepository extends JpaRepository<ClickCounter,Long> {

      @Modifying
      @Transactional
      @Query("update ClickCounter c set c.uniqueClick= c.uniqueClick+1  where c= :code")
      void updateUniqueClick(@Param("code") ClickCounter clickCounter);

      @Modifying
      @Transactional
      @Query("update ClickCounter c set c.totalClick= c.totalClick+1  where c= :code")
      void updateTotalClick(@Param("code") ClickCounter clickCounter);

      Optional<ClickCounter> findByUrlId(Long urlId);


}
