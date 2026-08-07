import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Reuses the site's actual hero headline and brand gradient — no new
// marketing copy, just the existing "Curated. Simple. Done." H1 (see
// components/Hero.tsx) rendered as a shareable card.
export const alt = "Unicrore — Curated. Simple. Done.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logoData = await readFile(
    join(process.cwd(), "public", "icon-512.png"),
    "base64",
  );
  const logoSrc = `data:image/png;base64,${logoData}`;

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
          background:
            "linear-gradient(135deg, #5a2a6e 0%, #451f55 55%, #2c1339 100%)",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoSrc}
          width={110}
          height={110}
          style={{ borderRadius: 24 }}
        />
        <div
          style={{
            marginTop: 40,
            fontSize: 78,
            fontWeight: 700,
            color: "#ffffff",
            textAlign: "center",
            lineHeight: 1.15,
          }}
        >
          Curated. Simple. Done.
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 30,
            color: "#c9a4dd",
            letterSpacing: 2,
          }}
        >
          unicrore.com
        </div>
      </div>
    ),
    { ...size },
  );
}
