package com.example.islamic;

import java.time.LocalDate;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class ApiController {
    private final DistrictRepository districts;
    private final PrayerService prayers;

    public ApiController(DistrictRepository districts, PrayerService prayers) {
        this.districts = districts;
        this.prayers = prayers;
    }

    @GetMapping("/districts")
    public List<District> districts() {
        return districts.findAll();
    }

    /** school: 0 = শাফেয়ী, 1 = হানাফি */
    @GetMapping("/prayer-times")
    public Map<String, Object> prayerTimes(@RequestParam double lat, @RequestParam double lng,
                                           @RequestParam(defaultValue = "1") int school) {
        String today = LocalDate.now(ZoneId.of("Asia/Dhaka")).format(DateTimeFormatter.ofPattern("dd-MM-yyyy"));
        return prayers.get(lat, lng, school, today);
    }

    @GetMapping("/ramadan")
    public List<Map<String, Object>> ramadan(@RequestParam double lat, @RequestParam double lng,
                                             @RequestParam(defaultValue = "1") int school,
                                             @RequestParam int year) {
        return prayers.ramadan(lat, lng, school, year);
    }
}