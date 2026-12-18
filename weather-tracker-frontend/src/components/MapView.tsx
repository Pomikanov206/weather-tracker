
import { useEffect, useState } from "react";
import L from "leaflet";

import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap
} from "react-leaflet";

import type { MeasurementPoint } from "../utils/groupMeasurements";

interface Props {
  points: MeasurementPoint[];
  selectedPoint: string | null;
  onSelectPoint: (key: string) => void;
}

type MapType = "standard" | "satellite" | "hybrid";

const markerIcon = L.icon({
  iconUrl: "/marker-icon.png",
  iconRetinaUrl: "/marker-icon-2x.png",
  shadowUrl: "/marker-shadow.png",

  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const mapLayers = {
  standard: {
    name: "Звичайна",
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  },
  satellite: {
    name: "Супутник",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: 'Tiles &copy; Esri'
  },
  hybrid: {
    name: "Гібрид",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: 'Tiles &copy; Esri'
  }
};

function MapController({
  selected
}: {
  selected: MeasurementPoint | null
}) {
  const map = useMap();

  useEffect(() => {
    if (selected) {
      map.flyTo(
        [selected.latitude, selected.longitude],
        16,
        { duration: 0.8 }
      );
    }
  }, [selected, map]);

  return null;
}

export default function MapView({
  points,
  selectedPoint,
  onSelectPoint
}: Props) {
  const defaultPosition: [number, number] =
    [48.4647, 35.0462];

  const [mapType, setMapType] =
    useState<MapType>("standard");

  const selected = points.find(
    (p) => p.key === selectedPoint
  ) ?? null;

  const currentLayer = mapLayers[mapType];

  return (
    <section className="map-section">
      <div className="section-title">
        <h2>Карта вимірювань</h2>
        <span>{points.length} місць</span>
      </div>

      <div className="map-wrapper">
        <MapContainer
          center={defaultPosition}
          zoom={13}
          className="map"
        >
          <TileLayer
            key={mapType}
            attribution={currentLayer.attribution}
            url={currentLayer.url}
          />

          {mapType === "hybrid" && (
            <TileLayer
              url="https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}"
              attribution=""
            />
          )}

          <MapController selected={selected} />

          {points.map((point) => (
            <Marker
              key={point.key}
              position={[
                point.latitude,
                point.longitude
              ]}
              icon={markerIcon}
              eventHandlers={{
                click: () => onSelectPoint(point.key)
              }}
            >
              <Popup>
                <strong>{point.name}</strong>
                <br />
                Вимірювань: {point.measurements.length}
                <br />
                Координати:
                <br />
                {point.latitude}, {point.longitude}
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        <div className="map-type-switcher">
          {(Object.keys(mapLayers) as MapType[]).map(
            (type) => (
              <button
                key={type}
                className={
                  mapType === type ? "active" : ""
                }
                onClick={() => setMapType(type)}
                type="button"
              >
                {mapLayers[type].name}
              </button>
            )
          )}
        </div>
      </div>
    </section>
  );
}
