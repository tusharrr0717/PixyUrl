package dev.domix.pixyurl_backend.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.HashSet;
import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@Entity
public class AppUser {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String role;
    @Email
    private String email;

    private String provider;

    private String providerSubject;

    @OneToMany(mappedBy = "appUser")
    private Set<Url> urlSet = new HashSet<>();

    public AppUser(String name, String role, String email, String provider, String providerSubject) {
        this.name = name;
        this.role = role;
        this.email = email;
        this.provider = provider;
        this.providerSubject = providerSubject;
    }
}
