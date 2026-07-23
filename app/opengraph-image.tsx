import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "WEARECAPA — Desarrollo web, SaaS y producto digital en Madrid";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const [interLight, interBold] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/inter-300.woff")),
    readFile(join(process.cwd(), "assets/fonts/inter-700.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 80px",
          backgroundColor: "#fbf7ee",
          fontFamily: "Inter",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -120,
            left: -80,
            width: 520,
            height: 520,
            borderRadius: 520,
            background: "rgba(199, 239, 71, 0.22)",
            filter: "blur(90px)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -140,
            right: -60,
            width: 460,
            height: 460,
            borderRadius: 460,
            background: "rgba(26, 56, 92, 0.16)",
            filter: "blur(100px)",
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 24,
            letterSpacing: 6,
            color: "#5d605e",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 14,
              backgroundColor: "#c7ef47",
              border: "2px solid #0e0f10",
              display: "flex",
            }}
          />
          MADRID · WEB · SAAS · DASHBOARDS · IA
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: 124,
            }}
          >
            <span
              style={{
                fontWeight: 300,
                letterSpacing: 18,
                color: "#2c3035",
              }}
            >
              WEARE
            </span>
            <span
              style={{
                fontWeight: 700,
                letterSpacing: 7,
                color: "#0b0d10",
              }}
            >
              CAPA
            </span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 36,
              fontWeight: 300,
              color: "#0e0f10",
            }}
          >
            Desarrollo de webs, SaaS y producto digital. Sin rodeos.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 26,
              fontWeight: 700,
              color: "#0e0f10",
            }}
          >
            wearecapa.es
          </div>
          <div
            style={{
              width: 220,
              height: 10,
              borderRadius: 10,
              backgroundColor: "#c7ef47",
              display: "flex",
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Inter", data: interLight, weight: 300, style: "normal" },
        { name: "Inter", data: interBold, weight: 700, style: "normal" },
      ],
    },
  );
}
