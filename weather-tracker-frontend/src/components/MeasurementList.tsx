
import { useState } from "react";
import type { MeasurementPoint } from "../utils/groupMeasurements";

interface Props {
  points: MeasurementPoint[];
  selectedPoint: string | null;
  onSelectPoint: (key: string) => void;
  onRenamePoint: (key: string, name: string) => void;
  loading: boolean;
  error: boolean;
}

export default function MeasurementList({
  points,
  selectedPoint,
  onSelectPoint,
  onRenamePoint,
  loading,
  error
}: Props) {
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  const startEdit = (point: MeasurementPoint) => {
    setEditing(point.key);
    setDraft(point.name);
  };

  const saveEdit = (key: string) => {
    const name = draft.trim();

    if (name) {
      onRenamePoint(key, name);
    }

    setEditing(null);
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Місця вимірювань</h2>
        <span className="count">{points.length}</span>
      </div>

      <div className="measurement-list">
        {loading && <div className="empty">Завантаження...</div>}

        {error && (
          <div className="empty">
            Не вдалося завантажити вимірювання
          </div>
        )}

        {!loading && !error && points.length === 0 && (
          <div className="empty">
            Поки немає вимірювань
          </div>
        )}

        {points.map((point) => {
          const latest = [...point.measurements].sort(
            (a, b) =>
              new Date(b.createdAt).getTime() -
              new Date(a.createdAt).getTime()
          )[0];

          const expanded = selectedPoint === point.key;

          return (
            <div
              key={point.key}
              className={`measurement-card ${expanded ? "active" : ""}`}
            >
              <div className="card-top">
                {editing === point.key ? (
                  <div className="rename-row">
                    <input
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      autoFocus
                      onKeyDown={(e) => {
                        if (e.key === "Enter") saveEdit(point.key);
                        if (e.key === "Escape") setEditing(null);
                      }}
                    />

                    <button onClick={() => saveEdit(point.key)}>
                      ✓
                    </button>

                    <button onClick={() => setEditing(null)}>
                      ✕
                    </button>
                  </div>
                ) : (
                  <>
                    <strong>{point.name}</strong>

                    <button
                      className="edit-button"
                      title="Змінити назву"
                      onClick={() => startEdit(point)}
                    >
                      ✎
                    </button>
                  </>
                )}
              </div>

              <button
                className="point-summary"
                onClick={() => onSelectPoint(
                  expanded ? "" : point.key
                )}
              >
                <span>
                  {point.measurements.length} вимірювань
                </span>

                <span>
                  {expanded ? "Згорнути ▲" : "Детальніше ▼"}
                </span>
              </button>

              <div className="weather-data">
                <div>
                  <span>🌡</span>
                  <strong>{latest.temperature} °C</strong>
                  <small>Температура</small>
                </div>

                <div>
                  <span>💧</span>
                  <strong>{latest.humidity} %</strong>
                  <small>Вологість</small>
                </div>
              </div>

              <div className="coordinates">
                📍 {point.latitude.toFixed(4)},{" "}
                {point.longitude.toFixed(4)}
              </div>

              {expanded && (
                <div className="history">
                  <strong>Історія вимірювань</strong>

                  {[...point.measurements]
                    .sort(
                      (a, b) =>
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime()
                    )
                    .map((m) => (
                      <div className="history-item" key={m.id}>
                        <span>
                          {new Date(m.createdAt).toLocaleString("uk-UA")}
                        </span>
                        <span>
                          {m.temperature} °C / {m.humidity} %
                        </span>
                      </div>
                    ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
