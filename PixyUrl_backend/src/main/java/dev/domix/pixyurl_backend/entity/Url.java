package dev.domix.pixyurl_backend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "urls")
public class Url {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String shortUrl;
    private String longUrl;

    private String urlIco;
    private String urlTitle;

    @OneToOne(mappedBy = "url", cascade = CascadeType.ALL, orphanRemoval = true)
    private ClickCounter clickCounter;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private AppUser appUser;

    public Url(String shortUrl, String longUrl, String urlIco, String urlTitle) {
        this.shortUrl = shortUrl;
        this.longUrl = longUrl;
        this.urlIco = urlIco;
        this.urlTitle = urlTitle;

    }

}
