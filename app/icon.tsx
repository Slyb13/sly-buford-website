import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: "SB" in white on black with a green bar. */
export default function Icon() {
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
          background: "#000",
          color: "#fff",
          fontSize: 34,
          fontWeight: 800,
          letterSpacing: -1,
        }}
      >
        <div style={{ display: "flex", marginTop: 2 }}>SB</div>
        <div style={{ display: "flex", width: 38, height: 5, background: "#398f39", marginTop: 2 }} />
      </div>
    ),
    size,
  );
}
