// === Enums ===

export type Side = "blue" | "red" | "neutral";
export type Domain = "maritime" | "ground" | "logistics";
export type UnitStatus = "operational" | "damaged" | "critical" | "destroyed";
export type AdjudicationStatus = "pending_review" | "approved" | "rejected" | "modified";
export type RiskLevel = "low" | "medium" | "high" | "critical";

export type NavalAssetType =
  | "surface_combatant"
  | "submarine"
  | "aircraft_carrier"
  | "amphibious"
  | "patrol_craft";

export type GroundUnitType =
  | "infantry"
  | "armor"
  | "artillery"
  | "mechanized"
  | "special_forces"
  | "air_defense";

export type TerrainType = "open" | "urban" | "forest" | "mountain" | "coastal" | "desert" | "swamp";
export type WeatherCondition = "clear" | "overcast" | "rain" | "snow" | "fog" | "storm";

// === Core Models ===

export interface NavalAsset {
  id: string;
  name: string;
  type: NavalAssetType;
  className: string;
  side: Side;
  position: { lat: number; lng: number };
  heading: number;
  speed: number;
  status: UnitStatus;
  hullIntegrity: number;      // 0-1
  propulsionDamage: number;   // 0-1
  weaponsDamage: number;      // 0-1
  sensorsDamage: number;      // 0-1
  readiness: number;          // computed
  fuelLevel: number;          // 0-1
  ammunitionLevel: number;    // 0-1
  crewSize: number;
  displacement: number;       // tons
}

export interface GroundUnit {
  id: string;
  name: string;
  type: GroundUnitType;
  side: Side;
  position: { lat: number; lng: number };
  heading: number;
  status: UnitStatus;
  personnelCount: number;
  maxPersonnel: number;
  combatPower: number;        // 0-1
  fatigue: number;            // 0-1
  morale: number;             // 0-1
  supplies: {
    ammunition: number;       // 0-1
    fuel: number;
    food: number;
    water: number;
    medical: number;
  };
  terrain: TerrainType;
  weather: WeatherCondition;
}

export interface SupplyDepot {
  id: string;
  name: string;
  position: { lat: number; lng: number };
  side: Side;
  status: "operational" | "damaged" | "destroyed";
  capacity: number;
  levels: {
    ammunition: number;
    fuel: number;
    food: number;
    water: number;
    medical: number;
  };
}

export interface SupplyRoute {
  id: string;
  name: string;
  from: { lat: number; lng: number };
  to: { lat: number; lng: number };
  waypoints?: { lat: number; lng: number }[];
  type: "sea" | "road" | "air";
  status: "open" | "contested" | "blocked";
  threatLevel: RiskLevel;
  distanceKm: number;
}

export interface ThreatZone {
  id: string;
  name: string;
  type: "anti_ship" | "air_defense" | "submarine" | "mine";
  center: { lat: number; lng: number };
  radiusKm: number;
  threatLevel: RiskLevel;
  side: Side;
}

export interface IntelItem {
  id: string;
  timestamp: string;
  source: "sigint" | "humint" | "radar" | "visual" | "satellite";
  summary: string;
  confidence: "low" | "medium" | "high";
  relatedUnitIds?: string[];
}

// === Combat Parameters ===

export interface CombatParams {
  attackerStrength: number;
  defenderStrength: number;
  attackerEffectiveness: number;
  defenderEffectiveness: number;
  terrainModifier: number;
  weatherModifier: number;
  supplyModifier: number;
}

export interface CombatResult {
  modelUsed: string;
  expectedCasualties: number;
  attackerCasualties: number;
  defenderCasualties: number;
  successProbability: number;
  effectivenessScore: number;
  durationEstimate: number;
  combatPowerRatio?: number;
}

// === Decisions ===

export interface PendingDecision {
  id: string;
  title: string;
  description: string;
  domain: Domain;
  moveType: string;
  involvedUnits: string[];
  targetArea?: { lat: number; lng: number };
  parameters: CombatParams;
  assessment: {
    successProbability: number;
    expectedCasualties: number;
    riskLevel: RiskLevel;
    recommendations: { type: string; message: string; priority: string }[];
    combatModel: string;
    confidence: "low" | "medium" | "high";
  };
  status: AdjudicationStatus;
}

export interface ResolvedDecision extends PendingDecision {
  resolution: "approved" | "rejected" | "modified";
  reasoning?: string;
  modifiedParameters?: Partial<CombatParams>;
  resolvedAt: string;
}

// === Game State ===

export interface GameState {
  id: string;
  turnNumber: number;
  timestamp: string;
  navalAssets: NavalAsset[];
  groundUnits: GroundUnit[];
  depots: SupplyDepot[];
  routes: SupplyRoute[];
  pendingDecisions: PendingDecision[];
  resolvedDecisions: ResolvedDecision[];
  threatZones: ThreatZone[];
  intel: IntelItem[];
}

// === What-If Branching ===

export interface BranchMetrics {
  blueNavalReadiness: number;
  redNavalReadiness: number;
  blueGroundEffectiveness: number;
  redGroundEffectiveness: number;
  blueCasualties: number;
  redCasualties: number;
  supplyStatus: number;
  missionSuccessProbability: number;
  forceRatio: number;
}

export interface Branch {
  id: string;
  name: string;
  parentStateId: string;
  decisions: Record<string, "approved" | "rejected" | "modified">;
  modifiedParameters: Record<string, Partial<CombatParams>>;
  resultingState: GameState;
  metrics: BranchMetrics;
}
