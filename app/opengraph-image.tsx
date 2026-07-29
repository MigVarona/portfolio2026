import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt =
  "WEARECAPA — Desarrollo web, apps, SaaS y producto digital";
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
          backgroundColor: "#050505",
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
            background: "rgba(199, 239, 71, 0.12)",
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
            background: "rgba(255, 255, 255, 0.05)",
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
            color: "#a1a1aa",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 14,
              backgroundColor: "#c7ef47",
              border: "2px solid #f4f4f5",
              display: "flex",
            }}
          />
          WEB · APPS · SAAS · DASHBOARDS · IA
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
                color: "#8d8d94",
              }}
            >
              WEARE
            </span>
            <span
              style={{
                fontWeight: 700,
                letterSpacing: 7,
                color: "#f4f4f5",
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
              color: "#f4f4f5",
            }}
          >
            Desarrollo de webs, apps, SaaS y producto digital.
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
              color: "#f4f4f5",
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
