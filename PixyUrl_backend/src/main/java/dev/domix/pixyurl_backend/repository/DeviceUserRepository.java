package dev.domix.pixyurl_backend.repository;

import dev.domix.pixyurl_backend.entity.DeviceUser;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface DeviceUserRepository extends JpaRepository<DeviceUser,Long> {

    Optional<DeviceUser> findByDeviceIdAndUrlCode(String deviceId,String urlCode);
}
