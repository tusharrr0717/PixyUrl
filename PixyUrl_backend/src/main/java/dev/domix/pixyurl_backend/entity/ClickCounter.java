package dev.domix.pixyurl_backend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
public class ClickCounter {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long uniqueClick;
    private Long totalClick;

    @OneToOne
    @JoinColumn(name = "url_id")
    private Url url;


}
