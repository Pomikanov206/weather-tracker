
import type { Measurement } from "../types/Measurement";
import type { MeasurementPoint } from "../utils/groupMeasurements";

interface Props {
  measurements: Measurement[];
  selected: MeasurementPoint | null;
  pointsCount: number;
}

export default function StatusBar({
  measurements,
  selected,
  pointsCount
}: Props) {
  const latest = [...measurements].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() -
      new Date(a.createdAt).getTime()
  )[0];

  return (
    <footer className="footer">
      <div>
        <span>Останнє вимірювання</span>
        <strong>
          {latest ? `${latest.temperature} °C` : "—"}
        </strong>
      </div>

      <div>
        <span>Вологість</span>
        <strong>
          {latest ? `${latest.humidity} %` : "—"}
        </strong>
      </div>

      <div>
        <span>Вибране місце</span>
        <strong>{selected?.name ?? "Не вибрано"}</strong>
      </div>

      <div>
        <span>Місць / вимірювань</span>
        <strong>{pointsCount} / {measurements.length}</strong>
      </div>
    </footer>
  );
}
