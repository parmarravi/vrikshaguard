"use client";
import dynamic from "next/dynamic";

export interface GeoMapProps {
  url: string;
  keyProp?: string;
  colors?: Record<string, string>;
  defaultColor?: string;
  hrefBase?: string;
  focus?: string[];
  highlight?: string;
  tooltips?: Record<string, string>;
  height?: number;
  tiles?: boolean;
  fadeOthers?: boolean;
}

const Inner = dynamic(() => import("./GeoMapInner"), {
  ssr: false,
  loading: () => <div className="h-[460px] animate-pulse rounded-2xl bg-stone-100" />,
});

export default function GeoMap(props: GeoMapProps) {
  return <Inner {...props} />;
}
