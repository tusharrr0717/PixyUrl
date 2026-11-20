package dev.domix.pixyurl_backend.controller;
import dev.domix.pixyurl_backend.service.QrCodeService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/qr")
public class QrCodeController {

    private final QrCodeService qrCodeService;

    @Value("${app.base-url}")
    private String baseUrl;

    public QrCodeController(QrCodeService qrCodeService) {
        this.qrCodeService = qrCodeService;
    }

    // Download the QR for a short link
    @GetMapping(value = "/{shortCode}", produces = MediaType.IMAGE_PNG_VALUE)
    public ResponseEntity<byte[]> downloadQr(
            @PathVariable String shortCode,
            @RequestParam(defaultValue = "512") int size) throws Exception {

        if (size < 128 || size > 1024) size = 512;   // keep size safe

        String shortUrl = baseUrl + "/" + shortCode;
        byte[] png = qrCodeService.generateQr(shortUrl, size);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"qr-" + shortCode + ".png\"")
                .body(png);
    }
}