package dev.domix.pixyurl_backend.dto;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@NoArgsConstructor
@AllArgsConstructor
@Getter
@Setter
public class UrlResponseDto {
    private String shortUrl;
    private String longUrl;

    private String urlIco;
    private String urlTitle;

    private Long totalClicks;
    private Long uniqueClicks;


}
