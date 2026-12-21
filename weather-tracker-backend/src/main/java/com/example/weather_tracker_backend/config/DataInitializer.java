package com.example.weather_tracker_backend.config;

import com.example.weather_tracker_backend.model.Measurement;
import com.example.weather_tracker_backend.service.MeasurementService;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    private final MeasurementService measurementService;

    public DataInitializer(MeasurementService measurementService) {
        this.measurementService = measurementService;
    }

    @Override
    public void run(String... args) {

        // Не додаємо демонстраційні записи повторно
        if (!measurementService.getAll().isEmpty()) {
            return;
        }

        // Точка 1
        addPoint(50.53649, 32.94724,
                new double[]{48.6, 45.2, 39.8},
                2026, 11, 25,9, 0);

        // Точка 2
        addPoint(50.537063, 32.947691,
                new double[]{51.3, 47.1, 41.5},
                2026, 11, 25,9, 30);

        // Точка 3
        addPoint(50.538318, 32.945352,
                new double[]{49.7, 46.4, 40.7},
                2026, 11, 25,10, 0);

        // Точка 4
        addPoint(50.537131, 32.944258,
                new double[]{53.1, 48.6, 43.2},
                2026, 11, 25, 10, 30);

        // Точка 5
        addPoint(50.53814, 32.943721,
                new double[]{50.2, 47.5, 42.1},
                2026, 11, 25,11, 0);

        // Точка 6
        addPoint(50.537404, 32.946994,
                new double[]{52.4, 48.1, 42.8},
                2026, 11, 25,11, 30);

        addPoint(48.461175, 35.065535,
                new double[]{0.5},
                2026, 12, 21,9, 10);

        System.out.println("Демонстраційні вимірювання завантажено: "
                + measurementService.getAll().size());
    }


    private void addPoint(
            double latitude,
            double longitude,
            double[] humidityValues,
            int year,
            int month,
            int day,
            int hour,
            int minute
    ) {
        LocalDateTime startTime = LocalDateTime.of(
                year, month, day, hour, minute
        );

        for (int i = 0; i < humidityValues.length; i++) {
            Measurement measurement = new Measurement(
                    null,
                    latitude,
                    longitude,
                    2.0,
                    humidityValues[i],
                    null
            );

            LocalDateTime measurementTime =
                    startTime.plusMinutes(i * 5);

            measurementService.add(measurement, measurementTime);
        }
    }
}
