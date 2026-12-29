import { areas, getArea, site } from "@/config/site";
import logo from "../../../public/branding/ently/logo.svg?raw";
import symbol from "../../../public/branding/ently/symbol.svg?raw";

const svgUrl = (svg: string) =>
  `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

export function OgCard({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const area = getArea(path);
  const category = area ? areas[area].title : "Documentação";
  const color = area === "developers" ? "#d6e1ef" : "#f4c5a9";
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        backgroundColor: "#f8f7f4",
        color: "#171717",
        fontFamily: "Geist",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "48px 56px",
          width: 884,
          height: "100%",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            height: 62,
            alignItems: "flex-start",
            borderBottom: "1px solid #ddd8d0",
          }}
        >
          <img src={svgUrl(logo)} width={122} height={39} alt="Ently" />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flex: 1,
            gap: 16,
          }}
        >
          <div
            style={{
              display: "flex",
              color: "#97462d",
              fontSize: 19,
              letterSpacing: "3px",
              fontWeight: 550,
            }}
          >
            {category.toLocaleUpperCase("pt-BR")}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              lineHeight: 1.04,
              letterSpacing: "-3px",
              fontWeight: 550,
            }}
          >
            {title}
          </div>
          {description && (
            <div
              style={{
                display: "flex",
                maxWidth: 700,
                fontSize: 26,
                lineHeight: 1.38,
                color: "#605e59",
              }}
            >
              {description}
            </div>
          )}
        </div>
        <div
          style={{
            display: "flex",
            borderTop: "1px solid #ddd8d0",
            paddingTop: 22,
            fontSize: 20,
            color: "#605e59",
          }}
        >
          {new URL(site.origin).hostname}
          {path === "/" ? "" : path}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          width: 316,
          height: "100%",
          padding: 24,
          boxSizing: "border-box",
          backgroundColor: color,
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            border: "1px solid #171717",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img src={svgUrl(symbol)} width={186} height={186} alt="" />
        </div>
      </div>
    </div>
  );
}
