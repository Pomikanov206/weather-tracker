
import type { Measurement } from "../types/Measurement";

export interface MeasurementPoint {
  key: string;
  name: string;
  latitude: number;
  longitude: number;
  measurements: Measurement[];
}

export function groupMeasurements(
  measurements: Measurement[],
  names: Record<string, string>
): MeasurementPoint[] {

  const groups = new Map<string, MeasurementPoint>();

  measurements.forEach((measurement) => {
    const key =
      `${measurement.latitude}:${measurement.longitude}`;

    if (!groups.has(key)) {
      groups.set(key, {
        key,
        name: names[key] || `Точка ${groups.size + 1}`,
        latitude: measurement.latitude,
        longitude: measurement.longitude,
        measurements: [],
      });
    }

    groups.get(key)!.measurements.push(measurement);
  });

  return Array.from(groups.values());
}
