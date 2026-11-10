package dev.domix.pixyurl_backend.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.aspectj.weaver.GeneratedReferenceTypeDelegate;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class DeviceUser {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String deviceId;
    private String urlCode;

    public DeviceUser(String deviceId, String urlCode) {
        this.deviceId = deviceId;
        this.urlCode = urlCode;
    }
}
