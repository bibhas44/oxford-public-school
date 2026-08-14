import { networkInterfaces } from "os";
import type { NextConfig } from "next";

// Next blocks cross-origin requests to dev-only assets by default, so opening
// the dev server from another device on the same Wi-Fi (http://<lan-ip>:3000)
// breaks HMR unless that origin is allowed. Detect this machine's LAN
// addresses at startup rather than hardcoding one, since DHCP reassigns them.
// Development only — this option has no effect on a production build.
const lanOrigins = Object.values(networkInterfaces())
  .flat()
  .filter((iface) => iface && iface.family === "IPv4" && !iface.internal)
  .map((iface) => iface!.address);

const nextConfig: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: lanOrigins,
};

export default nextConfig;
