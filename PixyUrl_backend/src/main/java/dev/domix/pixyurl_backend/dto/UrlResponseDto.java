package dev.domix.pixyurl_backend.dto;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
public class UrlResponseDto {
    private String shortUrl;
    private String longUrl;

    private String urlIco;
    private String urlTitle;


}
