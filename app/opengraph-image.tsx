import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Tsarahonenana — La technologie nous rapproche.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const svg = await readFile(join(process.cwd(), "public/images/logo-tsarahonenana-dark.svg"));
  const logo = `data:image/svg+xml;base64,${svg.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#062B3A",
          gap: 48,
        }}
      >
        <img src={logo} width={740} height={160} alt="" />
        <div style={{ display: "flex", fontSize: 44, color: "#86D9CF", fontWeight: 600 }}>
          La technologie nous rapproche.
        </div>
      </div>
    ),
    size,
  );
}
