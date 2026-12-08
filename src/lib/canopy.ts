import "server-only";
import canopyData from "@/data/canopy.json";
import canopyHistoryData from "@/data/canopy-history.json";

export interface WardCanopy {
  canopyPct: number;
  canopyChange10y: number;
  treeHa: number;
  ndviVegBaselinePct: number;
  ndviVegLatestPct: number;
}

export interface CityCanopyMeta {
  worldCoverTile: string;
  worldCoverYear: number;
  baselineDate: string;
  latestDate: string;
  baselineScenes: string[];
  latestScenes: string[];
}

const wards = canopyData.wards as Record<string, WardCanopy>;
const cities = canopyData.cities as Record<string, CityCanopyMeta>;

export function getWardCanopy(cityId: string, wardId: string): WardCanopy | undefined {
  return wards[`${cityId}:${wardId}`];
}

export function getCityCanopyMeta(cityId: string): CityCanopyMeta | undefined {
  return cities[cityId];
}

export interface CityCanopyHistory {
  years: Record<string, { date: string; scenes: string[] }>;
  avgCanopyPct: number[];
}

const historyCities = canopyHistoryData.cities as Record<string, CityCanopyHistory>;
const historyWards = canopyHistoryData.wards as Record<string, number[]>;

export function getCanopyHistoryYears(): number[] {
  return canopyHistoryData.years;
}

export function getCityCanopyHistory(cityId: string): CityCanopyHistory | undefined {
  return historyCities[cityId];
}

export function getWardCanopyHistory(cityId: string, wardId: string): number[] | undefined {
  return historyWards[`${cityId}:${wardId}`];
}

export function getWardGroupCanopy(cityId: string, wardIds: string[]) {
  const list = wardIds.map((id) => wards[`${cityId}:${id}`]).filter(Boolean);
  if (!list.length) return { avgCanopyPct: 0, avgChange10y: 0, totalTreeHa: 0 };
  const avgCanopyPct = +(list.reduce((s, w) => s + w.canopyPct, 0) / list.length).toFixed(1);
  const avgChange10y = +(list.reduce((s, w) => s + w.canopyChange10y, 0) / list.length).toFixed(1);
  const totalTreeHa = Math.round(list.reduce((s, w) => s + w.treeHa, 0));
  return { avgCanopyPct, avgChange10y, totalTreeHa };
}
