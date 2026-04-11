"use client";

import { create } from "zustand";

interface UIStore {
  currentStep: 1 | 2 | 3 | 4;
  selectedDecisionId: string | null;
  selectedUnitId: string | null;
  sidebarOpen: boolean;
  comparisonMode: boolean;
  mapCenter: { lat: number; lng: number } | null;
  mapZoom: number | null;

  setStep: (step: 1 | 2 | 3 | 4) => void;
  selectDecision: (id: string | null) => void;
  selectUnit: (id: string | null) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setComparisonMode: (mode: boolean) => void;
  flyTo: (center: { lat: number; lng: number }, zoom?: number) => void;
  resetMapView: () => void;
}

export const useUIStore = create<UIStore>((set) => ({
  currentStep: 1,
  selectedDecisionId: null,
  selectedUnitId: null,
  sidebarOpen: true,
  comparisonMode: false,
  mapCenter: null,
  mapZoom: null,

  setStep: (step) => set({ currentStep: step }),
  selectDecision: (id) => set({ selectedDecisionId: id }),
  selectUnit: (id) => set({ selectedUnitId: id }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setComparisonMode: (mode) => set({ comparisonMode: mode }),
  flyTo: (center, zoom) => set({ mapCenter: center, mapZoom: zoom ?? null }),
  resetMapView: () => set({ mapCenter: null, mapZoom: null }),
}));
