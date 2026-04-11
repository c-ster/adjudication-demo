/**
 * Map geography: bounds, key locations, and default view settings.
 */

export const MAP_BOUNDS = {
  north: 20.0,
  south: 8.0,
  east: 122.0,
  west: 108.0,
};

export const KEY_LOCATIONS = [
  { name: "Scarborough Shoal", lat: 15.13, lng: 117.76, type: "contested" as const },
  { name: "Thitu Island (PH)", lat: 11.05, lng: 114.28, type: "blue" as const },
  { name: "Subi Reef (Red)", lat: 10.92, lng: 114.08, type: "red" as const },
  { name: "Woody Island (Red)", lat: 16.84, lng: 112.34, type: "red" as const },
  { name: "Fiery Cross Reef (Red)", lat: 9.55, lng: 112.89, type: "red" as const },
  { name: "Clark Air Base (PH)", lat: 15.18, lng: 120.55, type: "blue" as const },
  { name: "Hainan Naval Base", lat: 18.25, lng: 109.5, type: "red" as const },
  { name: "Paracel Islands", lat: 16.5, lng: 112.0, type: "red" as const },
  { name: "Spratly Islands", lat: 10.0, lng: 114.0, type: "contested" as const },
];

export const SCENARIO_ENVIRONMENT = {
  date: "15 APR 2026",
  time: "0847Z",
  turn: 3,
  day: 2,
  weather: {
    general: "Partly cloudy, scattered squalls",
    seaState: "Sea State 3 (slight)",
    visibility: "8-12 nm (reduced in squalls)",
    wind: "NE 12-18 knots",
  },
  timeOfDay: "Morning",
};

export const SCENARIO_BRIEF = {
  title: "Operation Pacific Shield — Day 2 Situation Brief",
  overview:
    "Blue forces are conducting freedom of navigation operations in the South China Sea. Red forces have escalated from diplomatic protests to active military posturing, deploying a surface action group from Hainan and positioning a submarine in an interdiction posture south of Scarborough Shoal.",
  blueObjective:
    "Maintain freedom of navigation, protect forward-deployed forces on Thitu Island, and deter further Red escalation while preserving options for offensive action.",
  redObjective:
    "Deny Blue access to contested waters around Scarborough Shoal, interdict Blue supply lines, and establish a credible anti-access/area-denial (A2/AD) bubble around the Paracel and Spratly island chains.",
  keyDevelopments: [
    "Red surface action group (Type 055 + 2x Type 052D) departed Hainan 18 hours ago, now 180nm northwest of Blue CSG",
    "Red submarine detected in interdiction posture south of Scarborough Shoal — threatens Blue supply route to Thitu",
    "Two Type 022 missile boats moving to forward attack positions — likely targeting Blue naval logistics",
    "Forward supply depot on Thitu running low — ammunition at 45%, fuel at 35%",
    "Red garrison on Subi Reef showing signs of reduced readiness — possible window for action",
  ],
  criticalDecisions:
    "Three decisions require immediate adjudication: a maritime strike on the approaching Red surface group, repositioning Marines for a potential amphibious assault, and routing an emergency supply convoy through contested waters.",
};
