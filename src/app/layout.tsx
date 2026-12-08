import type { Metadata } from "next";
import Link from "next/link";
import { Leaf } from "lucide-react";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "VrikshaGuard India: ward-level tree transparency", template: "%s · VrikshaGuard India" },
  description:
    "One portal for every state, city, zone and ward: tree-felling notices, public opinion, objections, transplant survival and tree laws across India.",
};

const NAV = [
  { href: "/events", label: "Events" },
  { href: "/explore", label: "Explore & safari" },
  { href: "/learn", label: "Learn to plant" },
  { href: "/plants", label: "Plants" },
  { href: "/air", label: "Air quality" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/notices", label: "Notices" },
  { href: "/laws", label: "Tree laws" },
];
const UTIL = [
  { href: "/careers", label: "Forest careers" },
  { href: "/have-your-say", label: "Have your say" },
  { href: "/for-government", label: "For government" },
  { href: "/transparency", label: "Transparency" },
  { href: "/states", label: "States & UTs" },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <div className="bg-emerald-950 text-xs text-emerald-100">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-1.5">
            <p>
              <span className="mr-1.5 rounded bg-amber-400 px-1.5 py-0.5 font-bold text-emerald-950">Prototype</span>
              Items marked <strong>Sample</strong> are illustrative. <Link href="/transparency" className="underline">What&apos;s real?</Link>
            </p>
            <nav className="flex gap-4">
              {UTIL.map((u) => <Link key={u.href} href={u.href} className="hover:text-white hover:underline">{u.label}</Link>)}
            </nav>
          </div>
        </div>
        <header className="sticky top-0 z-[500] border-b border-stone-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center gap-6 px-4 py-3">
            <Link href="/" className="flex items-center gap-2 font-extrabold tracking-tight text-emerald-900">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-800 text-white"><Leaf size={20} /></span>
              <span className="font-display text-lg leading-none">VrikshaGuard<span className="block text-[11px] font-medium tracking-wide text-stone-500">Trees · Parks · Transparency · India</span></span>
            </Link>
            <nav className="hidden flex-1 items-center justify-end gap-0.5 text-sm xl:flex">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="rounded-lg px-3 py-1.5 font-medium text-stone-600 hover:bg-stone-100 hover:text-stone-900">
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
          <nav className="flex gap-1 overflow-x-auto border-t border-stone-100 px-2 py-1.5 text-sm xl:hidden">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="whitespace-nowrap rounded-lg px-3 py-1 font-medium text-stone-600 hover:bg-stone-100">
                {n.label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6">{children}</main>
        <footer className="mt-16 border-t border-stone-200 bg-white">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 text-sm text-stone-500 md:grid-cols-3">
            <div>
              <p className="font-bold text-stone-800">VrikshaGuard India</p>
              <p className="mt-1">A civic transparency portal for urban trees, built to be adopted by municipal tree authorities.</p>
            </div>
            <div>
              <p className="font-semibold text-stone-700">Data credits</p>
              <p className="mt-1">
                State boundaries: <a className="underline" href="https://github.com/datameet/maps">DataMeet India maps</a> (MIT). Ward boundaries:{" "}
                <a className="underline" href="https://github.com/datameet/Municipal_Spatial_Data">DataMeet Municipal Spatial Data</a> (CC BY 4.0). Base map © OpenFreeMap, © OpenMapTiles, © OpenStreetMap contributors.
              </p>
            </div>
            <div>
              <p className="font-semibold text-stone-700">Not legal advice</p>
              <p className="mt-1">Law summaries are for orientation and await legal review. Always check the official notice and the bare act.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
