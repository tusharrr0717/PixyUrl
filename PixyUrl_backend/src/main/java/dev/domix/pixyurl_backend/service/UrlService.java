package dev.domix.pixyurl_backend.service;

import dev.domix.pixyurl_backend.dto.UrlResponseDto;
import dev.domix.pixyurl_backend.entity.*;
import dev.domix.pixyurl_backend.repository.AppUserRepository;
import dev.domix.pixyurl_backend.repository.ClickCounterRepository;
import dev.domix.pixyurl_backend.repository.DeviceUserRepository;
import dev.domix.pixyurl_backend.repository.UrlRepo;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.net.URI;
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Optional;

@Service
public class UrlService {

    private final ClickCounterRepository clickCounterRepository;
    private final DeviceUserRepository deviceUserRepository;
    private UrlRepo urlRepo;
    private AppUserRepository appUserRepository;

    public UrlService(UrlRepo urlRepo, AppUserRepository appUserRepository, ClickCounterRepository clickCounterRepository, DeviceUserRepository deviceUserRepository){
        this.urlRepo = urlRepo;
        this.appUserRepository = appUserRepository;
        this.appUserRepository = appUserRepository;
        this.clickCounterRepository = clickCounterRepository;
        this.deviceUserRepository = deviceUserRepository;


    }
    @Transactional
    public String createUrl(String longUrl,String sub){
        String[] urlInfo =new String[2];
        try{
            urlInfo = fetch(longUrl);
        } catch (Exception e) {
            System.out.println("Unavble to fetch jsoup");
        }
        AppUser user =  appUserRepository.findByProviderSubject(sub)
                .orElseThrow(()-> new RuntimeException("Errorrrr!!!"));
        Url url = new Url();
        ClickCounter clickCounter = new ClickCounter();
        clickCounter.setUniqueClick(0L);
        clickCounter.setTotalClick(0L);

        url.setLongUrl(longUrl);
        if(urlInfo[1]==null||urlInfo[0]==null){
            url.setUrlIco("https://img.icons8.com/?size=100&id=63807&format=png&color=000000");
            url.setUrlTitle("Your Custom Link");
        }else{
            url.setUrlIco(urlInfo[1]);
            if(urlInfo[0]==""){
                url.setUrlTitle("Your Custom Link");
            }else {
                url.setUrlTitle(urlInfo[0]);
            }

        }

        url.setClickCounter(clickCounter);
        clickCounterRepository.save(clickCounter);

        urlRepo.save(url);
        url.setShortUrl("https://pixyurl.onrender.com/s/"+urlEncoder(url.getId()));
        clickCounter.setUrl(url);
        user.getUrlSet().add(url);
        url.setAppUser(user);
        return url.getShortUrl();

    }

    public List<UrlResponseDto> fetchAllUrls(String sub){
        AppUser user =  appUserRepository.findByProviderSubject(sub)
                .orElseThrow(()-> new RuntimeException("Errorrrr!!!"));
        System.out.println(user);
        List<Url> urlList = urlRepo.findAllByAppUser(user);

        List<UrlResponseDto> urlResponseDto = new LinkedList<>();

        for(Url urls: urlList){
            UrlResponseDto urlResponseDto1 = new UrlResponseDto(
                    urls.getShortUrl(),
                    urls.getLongUrl(),
                    urls.getUrlIco(),
                    urls.getUrlTitle(),urls.getClickCounter().getTotalClick(),urls.getClickCounter().getUniqueClick());
            urlResponseDto.add(urlResponseDto1);
        }

        return urlResponseDto;
    }
    @Transactional
    public String visitUrl(String shortUrl,String urlCode,String deviceId){
        shortUrl= "https://pixyurl.onrender.com/s/"+shortUrl;
       Url url = urlRepo.findByShortUrl(shortUrl)
               .orElseThrow(()->  new RuntimeException("URL NOT FOUND"));
       ClickCounter clickCounter = url.getClickCounter();
       clickCounterRepository.updateTotalClick(clickCounter);
       Optional<DeviceUser>existingDeviceUser = deviceUserRepository.findByDeviceIdAndUrlCode(deviceId,urlCode);
       if(existingDeviceUser.isEmpty()){
           DeviceUser deviceUser1 = new DeviceUser(deviceId,urlCode);
           deviceUserRepository.save(deviceUser1);
           clickCounterRepository.updateUniqueClick(clickCounter);

       }
       String res =url.getLongUrl();
       return res;
    }
    public ClickCounter getClicks(String shortUrl){
       Url url = urlRepo.findByShortUrl(shortUrl).orElseThrow(()-> new RuntimeException("Url not found sorry"));
       return url.getClickCounter();
    }

    @Transactional
    public Boolean deleteUrl(String shortUrl){
        Url url = urlRepo.findByShortUrl(shortUrl).orElseThrow(()-> new RuntimeException("Url Not Found(delete)"));
        urlRepo.delete(url);
        return true;
    }
    public String urlEncoder(Long id){
        Long code =123456789L;
        String shortString = Long.toString(code+id,36);

        return  shortString;
    }

    public String[] fetch(String url) throws Exception {
        Document doc = Jsoup.connect(url)
                .userAgent("Mozilla/5.0")
                .timeout(10000)
                .get();
        String title = doc.title();

        Element iconTag = doc.selectFirst("link[rel~=(?i)^(shortcut icon|icon)$]");
        String iconUrl;
        if (iconTag != null) {
            iconUrl = iconTag.absUrl("href");
        } else {

            URI uri = new URI(url);
            iconUrl = uri.getScheme() + "://" + uri.getHost() + "/favicon.ico";
        }
        return new String[]{title, iconUrl};
    }

}
