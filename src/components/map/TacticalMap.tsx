"use client";

import { useEffect, useRef, useMemo, useCallback } from "react";
import dynamic from "next/dynamic";
import { useGameStore } from "@/store/gameStore";
import { useUIStore } from "@/store/uiStore";
import { NavalAsset, GroundUnit, ThreatZone } from "@/engine/types";
import { COLORS } from "@/lib/constants";
import "leaflet/dist/leaflet.css";

// Dynamic import to avoid SSR issues with Leaflet
const MapContainer = dynamic(
  () => import("react-leaflet").then((m) => m.MapContainer),
  { ssr: false }
);
const TileLayer = dynamic(
  () => import("react-leaflet").then((m) => m.TileLayer),
  { ssr: false }
);
const CircleMarker = dynamic(
  () => import("react-leaflet").then((m) => m.CircleMarker),
  { ssr: false }
);
const Circle = dynamic(
  () => import("react-leaflet").then((m) => m.Circle),
  { ssr: false }
);
const Tooltip = dynamic(
  () => import("react-leaflet").then((m) => m.Tooltip),
  { ssr: false }
);
const Popup = dynamic(
  () => import("react-leaflet").then((m) => m.Popup),
  { ssr: false }
);

interface TacticalMapProps {
  className?: string;
  highlightUnitIds?: string[];
  onUnitClick?: (unitId: string) => void;
  flyToPosition?: { lat: number; lng: number } | null;
  flyToZoom?: number;
}

export default function TacticalMap({
  className = "",
  highlightUnitIds = [],
  onUnitClick,
  flyToPosition,
  flyToZoom,
}: TacticalMapProps) {
  const getActiveState = useGameStore((s) => s.getActiveState);
  const state = getActiveState();
  const selectedUnitId = useUIStore((s) => s.selectedUnitId);
  const selectUnit = useUIStore((s) => s.selectUnit);

  const handleUnitClick = useCallback(
    (id: string) => {
      selectUnit(id);
      onUnitClick?.(id);
    },
    [selectUnit, onUnitClick]
  );

  return (
    <div className={`relative ${className}`} style={{ minHeight: "400px" }}>
      <MapContainer
        center={[14.5, 115.0]}
        zoom={6}
        style={{ height: "100%", width: "100%", background: "#0a0e1a" }}
        zoomControl={true}
        attributionControl={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {/* Threat Zones */}
        {state.threatZones.map((tz) => (
          <Circle
            key={tz.id}
            center={[tz.center.lat, tz.center.lng]}
            radius={tz.radiusKm * 1000}
            pathOptions={{
              fillColor: tz.threatLevel === "high" ? "#ef4444" : "#f59e0b",
              fillOpacity: 0.08,
              color: tz.threatLevel === "high" ? "#ef4444" : "#f59e0b",
              weight: 1,
              opacity: 0.3,
              dashArray: "8 4",
            }}
          >
            <Tooltip direction="center" permanent className="threat-tooltip">
              <span style={{ color: "#ef4444", fontSize: "10px", fontFamily: "monospace" }}>
                {tz.name}
              </span>
            </Tooltip>
          </Circle>
        ))}

        {/* Naval Assets */}
        {state.navalAssets.map((asset) => (
          <CircleMarker
            key={asset.id}
            center={[asset.position.lat, asset.position.lng]}
            radius={getMarkerRadius(asset.type)}
            pathOptions={{
              fillColor: asset.side === "blue" ? COLORS.force.blue : COLORS.force.red,
              fillOpacity:
                highlightUnitIds.length > 0 && !highlightUnitIds.includes(asset.id)
                  ? 0.3
                  : 0.9,
              color:
                selectedUnitId === asset.id
                  ? "#ffffff"
                  : asset.side === "blue"
                  ? COLORS.force.blue
                  : COLORS.force.red,
              weight: selectedUnitId === asset.id ? 3 : 1.5,
              opacity: 1,
            }}
            eventHandlers={{
              click: () => handleUnitClick(asset.id),
            }}
          >
            <Tooltip direction="top" offset={[0, -10]}>
              <div style={{ fontFamily: "monospace", fontSize: "11px" }}>
                <div style={{ fontWeight: "bold", color: asset.side === "blue" ? COLORS.force.blue : COLORS.force.red }}>
                  {asset.name}
                </div>
                <div style={{ color: "#94a3b8" }}>{asset.className}</div>
                <div>
                  Readiness: {Math.round(asset.readiness * 100)}% |{" "}
                  <span style={{ color: getStatusColor(asset.status) }}>
                    {asset.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </Tooltip>
            <Popup>
              <UnitPopup type="naval" data={asset} />
            </Popup>
          </CircleMarker>
        ))}

        {/* Ground Units */}
        {state.groundUnits.map((unit) => (
          <CircleMarker
            key={unit.id}
            center={[unit.position.lat, unit.position.lng]}
            radius={7}
            pathOptions={{
              fillColor: unit.side === "blue" ? COLORS.force.blue : COLORS.force.red,
              fillOpacity:
                highlightUnitIds.length > 0 && !highlightUnitIds.includes(unit.id)
                  ? 0.3
                  : 0.9,
              color:
                selectedUnitId === unit.id
                  ? "#ffffff"
                  : unit.side === "blue"
                  ? COLORS.force.blue
                  : COLORS.force.red,
              weight: selectedUnitId === unit.id ? 3 : 1.5,
              opacity: 1,
            }}
            eventHandlers={{
              click: () => handleUnitClick(unit.id),
            }}
          >
            <Tooltip direction="top" offset={[0, -10]}>
              <div style={{ fontFamily: "monospace", fontSize: "11px" }}>
                <div style={{ fontWeight: "bold", color: unit.side === "blue" ? COLORS.force.blue : COLORS.force.red }}>
                  {unit.name}
                </div>
                <div style={{ color: "#94a3b8" }}>{unit.type} | {unit.personnelCount} pers.</div>
                <div>
                  <span style={{ color: getStatusColor(unit.status) }}>
                    {unit.status.toUpperCase()}
                  </span>
                </div>
              </div>
            </Tooltip>
            <Popup>
              <UnitPopup type="ground" data={unit} />
            </Popup>
          </CircleMarker>
        ))}

        {/* Supply Depots */}
        {state.depots.map((depot) => (
          <CircleMarker
            key={depot.id}
            center={[depot.position.lat, depot.position.lng]}
            radius={5}
            pathOptions={{
              fillColor: depot.side === "blue" ? "#f59e0b" : "#f97316",
              fillOpacity: 0.8,
              color: depot.side === "blue" ? "#f59e0b" : "#f97316",
              weight: 1,
            }}
          >
            <Tooltip direction="top" offset={[0, -8]}>
              <div style={{ fontFamily: "monospace", fontSize: "10px" }}>
                <div style={{ fontWeight: "bold" }}>{depot.name}</div>
                <div style={{ color: "#94a3b8" }}>Supply Depot</div>
              </div>
            </Tooltip>
          </CircleMarker>
        ))}

        <MapFlyHandler position={flyToPosition} zoom={flyToZoom} />
      </MapContainer>

      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 z-[1000] bg-navy-900/90 border border-navy-600 rounded-lg p-3 text-xs">
        <div className="font-semibold text-slate-300 mb-2">LEGEND</div>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-cyan-400 inline-block" />
            <span className="text-slate-400">Blue Force</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
            <span className="text-slate-400">Red Force</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
            <span className="text-slate-400">Supply Depot</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full border border-red-500/50 inline-block" style={{ background: "rgba(239,68,68,0.15)" }} />
            <span className="text-slate-400">Threat Zone</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Sub-component for flying to positions
function MapFlyHandler({ position, zoom }: { position?: { lat: number; lng: number } | null; zoom?: number }) {
  // This is a placeholder — in a production app you'd use useMap() hook.
  // For the demo, clicking decisions will trigger visual highlights rather than map fly-to.
  return null;
}

function UnitPopup({ type, data }: { type: "naval" | "ground"; data: NavalAsset | GroundUnit }) {
  if (type === "naval") {
    const asset = data as NavalAsset;
    return (
      <div style={{ fontFamily: "monospace", fontSize: "11px", minWidth: "200px" }}>
        <div style={{ fontWeight: "bold", marginBottom: "4px" }}>{asset.name}</div>
        <div style={{ color: "#64748b" }}>{asset.className}</div>
        <hr style={{ margin: "4px 0", borderColor: "#334155" }} />
        <div>Hull: {Math.round(asset.hullIntegrity * 100)}%</div>
        <div>Weapons: {Math.round((1 - asset.weaponsDamage) * 100)}%</div>
        <div>Sensors: {Math.round((1 - asset.sensorsDamage) * 100)}%</div>
        <div>Propulsion: {Math.round((1 - asset.propulsionDamage) * 100)}%</div>
        <hr style={{ margin: "4px 0", borderColor: "#334155" }} />
        <div>Ammo: {Math.round(asset.ammunitionLevel * 100)}%</div>
        <div>Fuel: {Math.round(asset.fuelLevel * 100)}%</div>
        <div>Crew: {asset.crewSize}</div>
      </div>
    );
  }

  const unit = data as GroundUnit;
  return (
    <div style={{ fontFamily: "monospace", fontSize: "11px", minWidth: "200px" }}>
      <div style={{ fontWeight: "bold", marginBottom: "4px" }}>{unit.name}</div>
      <div style={{ color: "#64748b" }}>{unit.type}</div>
      <hr style={{ margin: "4px 0", borderColor: "#334155" }} />
      <div>Personnel: {unit.personnelCount}/{unit.maxPersonnel}</div>
      <div>Combat Power: {Math.round(unit.combatPower * 100)}%</div>
      <div>Morale: {Math.round(unit.morale * 100)}%</div>
      <div>Fatigue: {Math.round(unit.fatigue * 100)}%</div>
      <hr style={{ margin: "4px 0", borderColor: "#334155" }} />
      <div>Ammo: {Math.round(unit.supplies.ammunition * 100)}%</div>
      <div>Fuel: {Math.round(unit.supplies.fuel * 100)}%</div>
    </div>
  );
}

function getMarkerRadius(type: string): number {
  switch (type) {
    case "aircraft_carrier": return 10;
    case "amphibious": return 9;
    case "surface_combatant": return 8;
    case "submarine": return 6;
    case "patrol_craft": return 5;
    default: return 7;
  }
}

function getStatusColor(status: string): string {
  switch (status) {
    case "operational": return "#22c55e";
    case "damaged": return "#f59e0b";
    case "critical": return "#ef4444";
    case "destroyed": return "#6b7280";
    default: return "#94a3b8";
  }
}
