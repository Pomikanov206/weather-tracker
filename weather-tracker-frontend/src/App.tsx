
import { useEffect, useMemo, useState } from "react";

import "leaflet/dist/leaflet.css";
import "./index.css";

import type { Measurement } from "./types/Measurement";
import { getMeasurements } from "./services/api";
import { groupMeasurements } from "./utils/groupMeasurements";

import Header from "./components/Header";
import MapView from "./components/MapView";
import MeasurementList from "./components/MeasurementList";
import StatusBar from "./components/StatusBar";

function App() {
  const [measurements, setMeasurements] =
    useState<Measurement[]>([]);

  const [names, setNames] =
    useState<Record<string, string>>({});

  const [selectedPoint, setSelectedPoint] =
    useState<string | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(false);

  useEffect(() => {
    getMeasurements()
      .then(setMeasurements)
      .catch((err) => {
        console.error(err);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, []);

  const points = useMemo(
    () => groupMeasurements(measurements, names),
    [measurements, names]
  );

  const renamePoint = (key: string, name: string) => {
    setNames((previous) => ({
      ...previous,
      [key]: name,
    }));
  };

  const selected = points.find(
    (point) => point.key === selectedPoint
  ) ?? null;

  return (
    <div className="app">
      <Header />

      <main className="main">
        <MapView
          points={points}
          selectedPoint={selectedPoint}
          onSelectPoint={setSelectedPoint}
        />

        <MeasurementList
          points={points}
          selectedPoint={selectedPoint}
          onSelectPoint={setSelectedPoint}
          onRenamePoint={renamePoint}
          loading={loading}
          error={error}
        />
      </main>

      <StatusBar
        measurements={measurements}
        selected={selected}
        pointsCount={points.length}
      />
    </div>
  );
}

export default App;
