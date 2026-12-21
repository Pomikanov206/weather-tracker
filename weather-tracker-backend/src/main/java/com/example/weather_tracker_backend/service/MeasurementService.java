
package com.example.weather_tracker_backend.service;

import com.example.weather_tracker_backend.model.Measurement;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class MeasurementService {

    private final List<Measurement> measurements = new ArrayList<>();

    private long nextId = 1;

    public List<Measurement> getAll() {
        return measurements;
    }

    public Measurement getById(Long id) {
        return measurements.stream()
                .filter(measurement -> measurement.getId().equals(id))
                .findFirst()
                .orElse(null);
    }

    // Звичайне додавання вимірювання через API
    public Measurement add(Measurement measurement) {
        return add(measurement, LocalDateTime.now());
    }

    // Додавання вимірювання із заданою датою та часом
    public Measurement add(
            Measurement measurement,
            LocalDateTime createdAt
    ) {
        measurement.setId(nextId++);
        measurement.setCreatedAt(createdAt);

        measurements.add(measurement);

        return measurement;
    }
}
