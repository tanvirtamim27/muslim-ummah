package com.example.islamic;

import java.util.List;
import java.util.Map;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class PrayerService {
    private final RestClient client = RestClient.create();

    @Cacheable("timings")
    @SuppressWarnings("unchecked")
    public Map<String, Object> get(double lat, double lng, int school, String date) {
        Map<String, Object> body = client.get()
                .uri("https://api.aladhan.com/v1/timings/{d}?latitude={la}&longitude={lo}&method=1&school={s}&timezonestring=Asia/Dhaka",
                        date, lat, lng, school)
                .retrieve().body(Map.class);
        return (Map<String, Object>) body.get("data");
    }

    /** রমজান মাসের (হিজরি মাস ৯) পুরো মাসের সময় */
    @Cacheable("ramadan")
    @SuppressWarnings("unchecked")
    public List<Map<String, Object>> ramadan(double lat, double lng, int school, int year) {
        Map<String, Object> body = client.get()
                .uri("https://api.aladhan.com/v1/hijriCalendar/{y}/9?latitude={la}&longitude={lo}&method=1&school={s}&timezonestring=Asia/Dhaka",
                        year, lat, lng, school)
                .retrieve().body(Map.class);
        return (List<Map<String, Object>>) body.get("data");
    }
}