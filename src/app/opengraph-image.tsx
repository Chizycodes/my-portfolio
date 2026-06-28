import { ImageResponse } from "next/og";
import data from "@/data";

export const alt = `${data.name} | ${data.profession}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
	return new ImageResponse(
		(
			<div
				style={{
					height: "100%",
					width: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "center",
					padding: "80px",
					background: "#030B2E",
					backgroundImage:
						"radial-gradient(circle at 18% 20%, rgba(82,222,229,0.28), transparent 42%), radial-gradient(circle at 85% 80%, rgba(167,139,250,0.28), transparent 45%)",
					fontFamily: "sans-serif",
				}}
			>
				<div style={{ display: "flex", color: "#52DEE5", fontSize: 30, marginBottom: 18 }}>Hi, my name is</div>
				<div style={{ display: "flex", color: "#C7D3FF", fontSize: 88, fontWeight: 800, letterSpacing: -2 }}>
					{data.name}
				</div>
				<div
					style={{
						display: "flex",
						fontSize: 56,
						fontWeight: 700,
						marginTop: 8,
						backgroundImage: "linear-gradient(120deg, #52DEE5, #A78BFA)",
						backgroundClip: "text",
						color: "transparent",
					}}
				>
					{data.profession}
				</div>
				<div style={{ display: "flex", color: "#A1ABBF", fontSize: 30, marginTop: 28 }}>
					6 years of experience · {data.location}
				</div>
			</div>
		),
		{ ...size }
	);
}
