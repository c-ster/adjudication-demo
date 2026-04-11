"use client";

import { useCallback } from "react";
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Circle,
  Tooltip,
  Popup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useGameStore } from "@/store/gameStore";
import { useUIStore } from "@/store/uiStore";
import { NavalAsset, GroundUnit } from "@/engine/types";
import { COLORS } from "@/lib/constants";

interface LeafletMapProps {
  highlightUnitIds?: string[];
  onUnitClick?: (unitId: string) => void;
}

export default function LeafletMap({
  highlightUnitIds = [],
  onUnitClick,
}: LeafletMapProps) {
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
    <MapContainer
      center={[14.5, 115.0]}
      zoom={6}
      style={{ height: "100%", width: "100%", background: "#0d1520" }}
      zoomControl={true}
      attributionControl={false}
    >
      <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />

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
          <Tooltip direction="center" permanent>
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
          eventHandlers={{ click: () => handleUnitClick(asset.id) }}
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
          eventHandlers={{ click: () => handleUnitClick(unit.id) }}
        >
          <Tooltip direction="top" offset={[0, -10]}>
            <div style={{ fontFamily: "monospace", fontSize: "11px" }}>
              <div style={{ fontWeight: "bold", color: unit.side === "blue" ? COLORS.force.blue : COLORS.force.red }}>
                {unit.name}
              </div>
              <div style={{ color: "#94a3b8" }}>{unit.type} | {unit.personnelCount} pers.</div>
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
            fillColor: COLORS.accent.gold,
            fillOpacity: 0.8,
            color: COLORS.accent.gold,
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
    </MapContainer>
  );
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
    case "damaged": return "#FFDD00";
    case "critical": return "#ef4444";
    case "destroyed": return "#6b7280";
    default: return "#94a3b8";
  }
}
