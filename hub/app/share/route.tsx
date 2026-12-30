import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column",
      justifyContent: "space-between", padding: 74, background: "#171616", color: "white" }}>
      <div style={{ display: "flex", alignSelf: "flex-start", background: "#2563eb", padding: "12px 30px", borderRadius: 14, fontSize: 44 }}>Bloc</div>
      <div style={{ fontSize: 86, letterSpacing: -3, lineHeight: 1.08 }}>Private AI for your team, on hardware you control.</div>
      <div style={{ fontSize: 30, color: "#b6caff" }}>Deploy  /  Manage  /  Scale</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
