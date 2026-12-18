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
import Login from "./components/Login";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem("weatherTrackerAuthenticated") === "true"
  );

  const [measurements, setMeasurements] = useState<Measurement[]>([]);

  const [names, setNames] = useState<Record<string, string>>({});

  const [selectedPoint, setSelectedPoint] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }

    setLoading(true);