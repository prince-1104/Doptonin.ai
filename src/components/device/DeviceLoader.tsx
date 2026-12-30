"use client";

import dynamic from "next/dynamic";

/** Three.js arrives after the page is readable. The split only works from a client component. */
export const DeviceLoader = dynamic(
  () => import("./DeviceScene").then((mod) => mod.DeviceScene),
  { ssr: false },
);
