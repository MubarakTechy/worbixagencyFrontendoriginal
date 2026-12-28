import type { ReactElement } from "react";

export type ArtKind =
  | "construction"
  | "roofing"
  | "plumbing"
  | "hvac"
  | "electrical"
  | "renovation"
  | "landscaping"
  | "home-improvement"
  | "solar-man"
  | "handy-man"
  | "pest-control"
  | "website-design"
  | "redesign"
  | "optimization"
  | "social-media"
  | "digital"
  | "maintenance"
  | "landing-pages"
  | "lawn-care"  
  |  "cleaning-services"
  | "pressure-washing"
  | "painting-decorating"
  | "flooring"
  | "gutter-services"
  | "windows-and-doors"
  | "fence-installation"
  | "garage-door-services"
  | "tree-services"
      | "appliance-repair"
    | "pool-services"
    | "property-maintenance"
  
  ;
/**
 * Line-art elevations in the same thin-stroke language as the Worbix logo.
 * Used wherever a project photograph will eventually sit (see <Photo />).
 */
const drawings: Partial<Record<ArtKind, ReactElement>> = {
  construction: (
    <>
      <path className="art-stroke" d="M40 260h320M70 260V110h110v150M70 160h110M70 210h110M70 110l55-30 55 30" />
      <path className="art-stroke" d="M215 260V60M215 60h120M335 60v40M215 90l60-30M262 260v-90h60v90M262 215h60" />
      <circle className="art-stroke" cx="335" cy="108" r="5" />
      <path className="art-stroke" d="M95 135h20M135 135h20M95 185h20M135 185h20" />
    </>
  ),
  roofing: (
    <>
      <path className="art-stroke" d="M30 175 200 60l170 115M60 175v85h280v-85" />
      <path className="art-stroke" d="M72 160 200 74M110 135l60-40M330 160 200 74M290 135l-60-40" opacity="0.5" />
      <path className="art-stroke" d="M95 150h210M120 130h160M145 110h110M170 90h60" opacity="0.7" />
      <path className="art-stroke" d="M290 80V50h28v50M165 260v-60h70v60M100 190h35v35h-35zM265 190h35v35h-35z" />
    </>
  ),
  plumbing: (
    <>
      <path className="art-stroke" d="M30 90h150v60h110v70h80" />
      <path className="art-stroke" d="M30 74h26v32H30zM334 204h26v32h-26z" />
      <path className="art-stroke" d="M115 90V60M95 60h40M235 150v-30M215 120h40" />
      <circle className="art-stroke" cx="180" cy="120" r="14" />
      <path className="art-stroke" d="M310 220v40M300 260h20M180 150v60" />
      <path className="art-stroke" d="M172 120h16M180 112v16" opacity="0.6" />
    </>
  ),
  hvac: (
    <>
      <path className="art-stroke" d="M80 110h240v150H80zM80 150h240" />
      <circle className="art-stroke" cx="200" cy="205" r="42" />
      <path className="art-stroke" d="M200 205l0-38M200 205l33 19M200 205l-33 19" />
      <path className="art-stroke" d="M100 126h200M100 138h200" opacity="0.6" />
      <path className="art-stroke" d="M120 95c0-20 25-20 25-40M200 95c0-20 25-20 25-40M280 95c0-20 25-20 25-40" opacity="0.7" />
    </>
  ),
  electrical: (
    <>
      <path className="art-stroke" d="M60 270V40M30 70h60M30 100h60M60 70 20 130M60 70l40 60" opacity="0.8" />
      <path className="art-stroke" d="M90 70C170 110 250 110 310 70M90 100C170 140 250 140 310 100" opacity="0.7" />
      <path className="art-stroke" d="M240 150h120v110H240zM258 168h36v24h-36zM306 168h36v24h-36zM258 206h36v24h-36zM306 206h36v24h-36z" />
      <path className="art-stroke" d="M276 175v10M324 175v10M276 213v10M324 213v10" />
    </>
  ),
  renovation: (
    <>
      <path className="art-stroke" d="M40 260V70h320v190M40 260h320" />
      <path className="art-stroke" d="M40 70l40 30h240l40-30M80 100v160M320 100v160" opacity="0.6" />
      <path className="art-stroke" d="M150 260v-100h70v100M150 160h70" />
      <path className="art-stroke" d="M250 150h50v40h-50zM250 170h50M275 150v40" />
      <path className="art-stroke" d="M40 285h320M40 280v10M360 280v10M200 280v10" opacity="0.7" />
    </>
  ),
  landscaping: (
    <>
      <path className="art-stroke" d="M20 260h360" />
      <circle className="art-stroke" cx="90" cy="150" r="44" />
      <path className="art-stroke" d="M90 194v66M90 215l22-22M90 235l-22-22" />
      <circle className="art-stroke" cx="250" cy="175" r="30" />
      <path className="art-stroke" d="M250 205v55M250 232l15-15" />
      <path className="art-stroke" d="M310 260c0-30 10-45 22-45s22 15 22 45M300 260v-35M360 260v-35" opacity="0.7" />
      <path className="art-stroke" d="M140 260c40-40 80-10 110 0" opacity="0.6" />
      <path className="art-stroke" d="M30 100c60-40 100-40 160 0" opacity="0.4" />
    </>
  ),
  "home-improvement": (
    <>
      <path className="art-stroke" d="M50 135 200 50l150 85M75 135v125h250V135" />
      <path className="art-stroke" d="M95 165h60v50H95zM125 165v50M95 190h60M245 165h60v50h-60zM275 165v50M245 190h60" />
      <path className="art-stroke" d="M180 260v-70h40v70M30 260h340" />
      <path className="art-stroke" d="M60 260v20h280v-20M80 280v8M320 280v8" opacity="0.6" />
    </>
  ),
};

export function Art({ kind, className = "" }: { kind: ArtKind; className?: string }) {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label={`Line illustration: ${kind.replace("-", " ")}`} className={className} preserveAspectRatio="xMidYMid meet">
      {drawings[kind] ?? drawings.construction}
    </svg>
  );
}
