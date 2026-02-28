import { useState } from "react";

// ─── VECTOR DATA ───
// GOP: Trust vs. Cynicism | Science vs. Purity | Autonomy vs. Public Health | Free Markets vs. Economic Populism
const GOP_VECTORS = {
  TSP: { name:"TRUST THE SCIENCE PRAGMATISTS", pop:2, trust:0.37, science:0.23, autonomy:-0.20, markets:-0.11 },
  CEC: { name:"CONSUMER EMPOWERMENT CHAMPIONS", pop:7, trust:0.24, science:0.26, autonomy:-0.30, markets:-0.01 },
  TC:  { name:"TRADITIONAL CONSERVATIVES", pop:6, trust:0.42, science:0.21, autonomy:-0.21, markets:0.29 },
  HF:  { name:"HEALTH FUTURISTS", pop:2, trust:0.04, science:0.29, autonomy:-0.29, markets:-0.34 },
  PP:  { name:"PRICE POPULISTS", pop:3, trust:-0.19, science:0.23, autonomy:-0.17, markets:-0.36 },
  WE:  { name:"WELLNESS EVANGELISTS", pop:9, trust:-0.02, science:-0.22, autonomy:0.16, markets:0.24 },
  PFF: { name:"PALEO FREEDOM FIGHTERS", pop:4, trust:-0.43, science:-0.43, autonomy:0.41, markets:0.09 },
  HHN: { name:"HOLISTIC HEALTH NATURALISTS", pop:3, trust:-0.07, science:0.03, autonomy:-0.03, markets:-0.09 },
  MFL: { name:"MEDICAL FREEDOM LIBERTARIANS", pop:5, trust:-0.20, science:-0.06, autonomy:0.09, markets:-0.12 },
  VS:  { name:"VACCINE SKEPTICS", pop:5, trust:-0.64, science:-0.46, autonomy:0.36, markets:-0.19 },
};

// DEM: Reform vs. Status Quo | Equity vs. Individualism | Domestic vs. Global Focus | Private Partnerships vs. Public Sector
// INDUSTRY sign flipped from raw data so positive = pro-private partnership
const DEM_VECTORS = {
  UCP: { name:"UNIVERSAL CARE PROGRESSIVES", pop:11, reform:0.70, equity:0.46, domestic:-0.19, private:-0.53 },
  FJP: { name:"FAITH & JUSTICE PROGRESSIVES", pop:10, reform:0.06, equity:0.31, domestic:0.16, private:-0.02 },
  HCP: { name:"HEALTH CARE PROTECTIONISTS", pop:8, reform:-0.37, equity:-0.29, domestic:0.33, private:-0.12 },
  GHI: { name:"GLOBAL HEALTH INSTITUTIONALISTS", pop:10, reform:0.32, equity:0.22, domestic:-0.46, private:0.14 },
  HAD: { name:"HEALTH ABUNDANCE DEMOCRATS", pop:8, reform:-0.24, equity:-0.43, domestic:0.31, private:0.33 },
  HCI: { name:"HEALTH CARE INCREMENTALISTS", pop:7, reform:-0.77, equity:-0.52, domestic:-0.01, private:0.40 },
};

const GOP_AXES = [
  { key:"trust",    pos:"Trust",         neg:"Cynicism" },
  { key:"science",  pos:"Science",       neg:"Purity" },
  { key:"autonomy", pos:"Autonomy",      neg:"Public Health" },
  { key:"markets",  pos:"Markets",      neg:"Econ. Populism" },
];

const DEM_AXES = [
  { key:"reform",   pos:"Reform",   neg:"Status Quo" },
  { key:"equity",   pos:"Justice",  neg:"Individualism" },
  { key:"domestic", pos:"Leader",   neg:"Global Focus" },
  { key:"private",  pos:"Industry", neg:"Public Sector" },
];

const SCALE_MIN = -0.85;
const SCALE_MAX = 0.85;
const SCALE_RANGE = SCALE_MAX - SCALE_MIN;

function valToR(val, maxR) {
  return ((val - SCALE_MIN) / SCALE_RANGE) * maxR;
}

// ─── RADAR CHART ───
function VectorRadar({ code, data, axes, party, isSelected, onSelect }) {
  const size = 290;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 88;
  const zeroR = valToR(0, maxR);

  const partyColor = party === "GOP" ? "#ef4444" : "#3b82f6";
  const fillColor = party === "GOP" ? "rgba(239,68,68,0.18)" : "rgba(59,130,246,0.18)";
  const fillColorHover = party === "GOP" ? "rgba(239,68,68,0.28)" : "rgba(59,130,246,0.28)";
  const strokeColor = party === "GOP" ? "#f87171" : "#60a5fa";

  // 4 axes at 0°, 90°, 180°, 270° (top, right, bottom, left)
  const angles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];

  const getPoint = (angle, radius) => ({
    x: cx + Math.cos(angle) * radius,
    y: cy + Math.sin(angle) * radius,
  });

  // Grid rings at -0.4, 0, 0.4
  const gridVals = [-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6];

  // Data polygon points
  const values = axes.map(a => data[a.key]);
  const polyPoints = values.map((v, i) => {
    const r = valToR(v, maxR);
    return getPoint(angles[i], r);
  });
  const polyStr = polyPoints.map(p => `${p.x},${p.y}`).join(" ");

  // Dot positions
  const dots = values.map((v, i) => ({
    ...getPoint(angles[i], valToR(v, maxR)),
    val: v,
  }));

  return (
    <div
      onClick={() => onSelect(code)}
      style={{
        background: isSelected ? "#111827" : "#0a0e1a",
        border: isSelected ? `2px solid ${strokeColor}` : "1px solid #1e293b",
        borderRadius: 10,
        padding: "12px 14px 10px",
        cursor: "pointer",
        transition: "all 0.2s",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
        <span style={{
          fontSize: 13, fontWeight: 800, color: partyColor,
          fontFamily: "'JetBrains Mono',monospace", letterSpacing: 0.5,
        }}>{code}</span>
        <span style={{
          fontSize: 7, padding: "1px 5px", borderRadius: 3,
          background: party === "GOP" ? "#7f1d1d" : "#1e3a5f",
          color: party === "GOP" ? "#fca5a5" : "#93c5fd",
          fontFamily: "'JetBrains Mono',monospace", fontWeight: 600,
        }}>{data.pop}%</span>
      </div>
      <div style={{
        fontSize: 7, fontWeight: 700, color: "#94a3b8", textAlign: "center",
        fontFamily: "'Poppins',sans-serif", textTransform: "uppercase",
        letterSpacing: 0.3, lineHeight: 1.15, minHeight: 20, marginBottom: 2,
        maxWidth: 200,
      }}>{data.name}</div>

      {/* Radar SVG */}
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow: "visible" }}>
        {/* Grid circles */}
        {gridVals.map((gv, gi) => {
          const r = valToR(gv, maxR);
          const isZero = gv === 0;
          const isMajor = Math.abs(gv) === 0.4;
          return (
            <circle key={gi}
              cx={cx} cy={cy} r={r}
              fill="none"
              stroke={isZero ? "#475569" : isMajor ? "#1e293b" : "#141a28"}
              strokeWidth={isZero ? 1.5 : 0.5}
              strokeDasharray={isZero ? "none" : isMajor ? "3,3" : "1,3"}
            />
          );
        })}

        {/* Outer boundary */}
        <circle cx={cx} cy={cy} r={maxR} fill="none" stroke="#1e293b" strokeWidth={0.5} />

        {/* Axis lines */}
        {angles.map((a, i) => {
          const inner = getPoint(a, 0);
          const outer = getPoint(a, maxR);
          return <line key={i} x1={cx} y1={cy} x2={outer.x} y2={outer.y} stroke="#1e293b" strokeWidth={0.5} />;
        })}

        {/* Data polygon */}
        <polygon points={polyStr} fill={isSelected ? fillColorHover : fillColor} stroke={strokeColor} strokeWidth={2} strokeLinejoin="round" />

        {/* Data dots */}
        {dots.map((d, i) => (
          <g key={i}>
            <circle cx={d.x} cy={d.y} r={4} fill={strokeColor} stroke="#0a0e1a" strokeWidth={1.5} />
            {/* Value label near dot */}
            <text
              x={d.x + (i === 1 ? 10 : i === 3 ? -10 : 0)}
              y={d.y + (i === 0 ? -9 : i === 2 ? 13 : 0)}
              textAnchor={i === 1 ? "start" : i === 3 ? "end" : "middle"}
              dominantBaseline={i === 0 ? "auto" : i === 2 ? "hanging" : "central"}
              fontSize={9} fontWeight={700} fill={strokeColor}
              fontFamily="'JetBrains Mono',monospace"
            >
              {d.val > 0 ? "+" : ""}{d.val.toFixed(2)}
            </text>
          </g>
        ))}

        {/* Axis labels - POSITIVE (outer) */}
        {axes.map((ax, i) => {
          const labelR = maxR + 22;
          const p = getPoint(angles[i], labelR);
          const anchor = i === 1 ? "start" : i === 3 ? "end" : "middle";
          const dy = i === 0 ? -4 : i === 2 ? 6 : 0;
          return (
            <text key={`pos-${i}`}
              x={p.x} y={p.y + dy}
              textAnchor={anchor} dominantBaseline="central"
              fontSize={8} fontWeight={700} fill="#e2e8f0"
              fontFamily="'Poppins',sans-serif" letterSpacing={0.3}
            >
              {ax.pos.toUpperCase()}
            </text>
          );
        })}

        {/* Axis labels - NEGATIVE (near center) */}
        {axes.map((ax, i) => {
          const labelR = 12;
          const p = getPoint(angles[i], labelR);
          const anchor = i === 1 ? "start" : i === 3 ? "end" : "middle";
          const dy = i === 0 ? -2 : i === 2 ? 4 : 0;
          const dx = i === 1 ? 4 : i === 3 ? -4 : 0;
          return (
            <text key={`neg-${i}`}
              x={p.x + dx} y={p.y + dy}
              textAnchor={anchor} dominantBaseline="central"
              fontSize={6} fontWeight={500} fill="#64748b"
              fontFamily="'JetBrains Mono',monospace"
            >
              {ax.neg.toUpperCase()}
            </text>
          );
        })}

        {/* Zero label */}
        <text x={cx + zeroR + 3} y={cy - 4} fontSize={5} fill="#475569" fontFamily="'JetBrains Mono',monospace">0</text>
      </svg>
    </div>
  );
}

// ─── DETAIL PANEL ───
function VectorDetail({ code, data, axes, party }) {
  const partyColor = party === "GOP" ? "#ef4444" : "#3b82f6";
  const barColor = party === "GOP" ? "#f87171" : "#60a5fa";
  const barBg = party === "GOP" ? "#2d1215" : "#0f1a2e";

  return (
    <div style={{
      background: "#0f1729", border: "1px solid #1e293b", borderRadius: 8,
      padding: 16, animation: "fadeIn 0.25s ease",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
        <div style={{
          width: 44, height: 44, borderRadius: "50%", background: "#1e293b",
          border: `3px solid ${partyColor}`, display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: 14, fontWeight: 700, color: partyColor,
          fontFamily: "'JetBrains Mono',monospace",
        }}>{code.slice(0, 2)}</div>
        <div>
          <div style={{
            fontFamily: "'Poppins',sans-serif", fontSize: 15, fontWeight: 700,
            color: "#f1f5f9", textTransform: "uppercase",
          }}>{data.name}</div>
          <div style={{ display: "flex", gap: 4, marginTop: 3 }}>
            <span style={{
              fontSize: 8, padding: "2px 6px", borderRadius: 3,
              background: party === "GOP" ? "#7f1d1d" : "#1e3a5f",
              color: party === "GOP" ? "#fca5a5" : "#93c5fd",
              fontFamily: "'JetBrains Mono',monospace", fontWeight: 600,
            }}>{party}</span>
            <span style={{
              fontSize: 8, padding: "2px 6px", borderRadius: 3, background: "#1e293b",
              color: "#94a3b8", fontFamily: "'JetBrains Mono',monospace",
            }}>{data.pop}% of electorate</span>
          </div>
        </div>
      </div>

      <div style={{ fontSize: 8, color: "#64748b", fontFamily: "'JetBrains Mono',monospace", letterSpacing: 1, marginBottom: 10 }}>
        VECTOR FINGERPRINT · Z-SCORE DEVIATION FROM SEGMENT MEAN
      </div>

      {/* Horizontal diverging bars */}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {axes.map((ax, i) => {
          const val = data[ax.key];
          const absPct = Math.abs(val) / 0.85 * 100;
          const isPos = val >= 0;

          return (
            <div key={ax.key}>
              {/* Labels row */}
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                <span style={{ fontSize: 8, color: !isPos ? barColor : "#475569", fontWeight: !isPos ? 700 : 400, fontFamily: "'JetBrains Mono',monospace" }}>
                  ← {ax.neg}
                </span>
                <span style={{ fontSize: 8, color: isPos ? barColor : "#475569", fontWeight: isPos ? 700 : 400, fontFamily: "'JetBrains Mono',monospace" }}>
                  {ax.pos} →
                </span>
              </div>

              {/* Diverging bar */}
              <div style={{ display: "flex", alignItems: "center", gap: 0 }}>
                {/* Left half (negative) */}
                <div style={{ flex: 1, height: 28, background: barBg, borderRadius: "4px 0 0 4px", position: "relative", overflow: "hidden" }}>
                  {!isPos && (
                    <div style={{
                      position: "absolute", right: 0, top: 0, height: "100%",
                      width: `${absPct}%`, background: barColor, borderRadius: "4px 0 0 4px",
                      opacity: 0.7, transition: "width 0.5s",
                    }} />
                  )}
                  {!isPos && (
                    <div style={{
                      position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)",
                      fontSize: 12, fontWeight: 800, color: "#fff", fontFamily: "'JetBrains Mono',monospace",
                    }}>{val.toFixed(2)}</div>
                  )}
                </div>

                {/* Center line */}
                <div style={{ width: 2, height: 36, background: "#475569", flexShrink: 0, zIndex: 2 }} />

                {/* Right half (positive) */}
                <div style={{ flex: 1, height: 28, background: barBg, borderRadius: "0 4px 4px 0", position: "relative", overflow: "hidden" }}>
                  {isPos && (
                    <div style={{
                      position: "absolute", left: 0, top: 0, height: "100%",
                      width: `${absPct}%`, background: barColor, borderRadius: "0 4px 4px 0",
                      opacity: 0.7, transition: "width 0.5s",
                    }} />
                  )}
                  {isPos && (
                    <div style={{
                      position: "absolute", left: 8, top: "50%", transform: "translateY(-50%)",
                      fontSize: 12, fontWeight: 800, color: "#fff", fontFamily: "'JetBrains Mono',monospace",
                    }}>+{val.toFixed(2)}</div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── MAIN ───
export default function VectorFingerprints() {
  const [selected, setSelected] = useState(null);

  const gopEntries = Object.entries(GOP_VECTORS);
  const demEntries = Object.entries(DEM_VECTORS);

  const selectedData = selected
    ? (GOP_VECTORS[selected]
      ? { data: GOP_VECTORS[selected], axes: GOP_AXES, party: "GOP" }
      : { data: DEM_VECTORS[selected], axes: DEM_AXES, party: "DEM" })
    : null;

  return (
    <div style={{
      fontFamily: "'Quicksand',-apple-system,sans-serif",
      background: "#080c16", color: "#e2e8f0", minHeight: "100vh",
      padding: "20px 16px",
    }}>
      <style>{`
        @keyframes fadeIn { from { opacity:0; transform:translateY(6px) } to { opacity:1; transform:translateY(0) } }
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500;600;700;800&family=Quicksand:wght@400;500;600;700&display=swap');
      `}</style>

      <div style={{ maxWidth: 1500, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, letterSpacing: 3, color: "#475569", marginBottom: 3 }}>
            RESERVOIR HEALTH PRISM PULSE
          </div>
          <h1 style={{
            fontFamily: "'Poppins',sans-serif", fontSize: 22, fontWeight: 800,
            color: "#f1f5f9", margin: 0, letterSpacing: 0.3,
          }}>PRISM VECTOR FINGERPRINTS</h1>
          <div style={{
            fontFamily: "'Poppins',sans-serif", fontSize: 13, fontWeight: 600,
            color: "#a78bfa", marginTop: 2,
          }}>BEHAVIORAL SEGMENTATION MODE VECTORS</div>
          <div style={{
            fontSize: 11, color: "#94a3b8", maxWidth: 1000, lineHeight: 1.6, marginTop: 6,
          }}>
            Each segment's position on the four latent dimensions that define the segmentation. 
            The <span style={{ color: "#475569" }}>diamond at center</span> marks zero — the population mean. 
            Vertices pushing outward indicate stronger alignment with that pole; vertices pulling 
            inward indicate alignment with the opposite pole. Click any segment to expand.
          </div>
        </div>

        {/* ═══ GOP ═══ */}
        <div style={{ marginBottom: 24 }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 8, marginBottom: 10,
            paddingBottom: 6, borderBottom: "2px solid #ef4444",
          }}>
            <span style={{
              fontSize: 10, fontWeight: 700, color: "#f87171",
              fontFamily: "'JetBrains Mono',monospace", letterSpacing: 2,
            }}>REPUBLICAN</span>
            <span style={{ fontSize: 8, color: "#64748b", fontFamily: "'JetBrains Mono',monospace" }}>
              Trust vs. Cynicism · Science vs. Purity · Autonomy vs. Public Health · Markets vs. Econ. Populism
            </span>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 1fr)",
            gap: 6,
            overflow: "visible",
          }}>
            {gopEntries.map(([code, data]) => (
              <VectorRadar
                key={code} code={code} data={data} axes={GOP_AXES} party="GOP"
                isSelected={selected === code} onSelect={setSelected}
              />
            ))}
          </div>
        </div>

        {/* ═══ DEM ═══ */}
        <div style={{ marginBottom: 20 }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 8, marginBottom: 10,
            paddingBottom: 6, borderBottom: "2px solid #3b82f6",
          }}>
            <span style={{
              fontSize: 10, fontWeight: 700, color: "#60a5fa",
              fontFamily: "'JetBrains Mono',monospace", letterSpacing: 2,
            }}>DEMOCRAT</span>
            <span style={{ fontSize: 8, color: "#64748b", fontFamily: "'JetBrains Mono',monospace" }}>
              Reform vs. Status Quo · Justice vs. Individualism · Leader vs. Global Focus · Industry vs. Public Sector
            </span>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: 6,
            overflow: "visible",
          }}>
            {demEntries.map(([code, data]) => (
              <VectorRadar
                key={code} code={code} data={data} axes={DEM_AXES} party="DEM"
                isSelected={selected === code} onSelect={setSelected}
              />
            ))}
          </div>
        </div>

        {/* ═══ SELECTED DETAIL ═══ */}
        {selectedData && (
          <div style={{ maxWidth: 700, margin: "0 auto" }}>
            <VectorDetail
              code={selected} data={selectedData.data}
              axes={selectedData.axes} party={selectedData.party}
            />
          </div>
        )}

        {/* Footer */}
        <div style={{
          marginTop: 16, padding: "8px 0", borderTop: "1px solid #1e293b",
          fontSize: 8, color: "#475569", fontFamily: "'JetBrains Mono',monospace",
          display: "flex", justifyContent: "space-between",
        }}>
          <span>PRISM V3.1 · RESERVOIR COMMUNICATIONS GROUP · CONFIDENTIAL & PROPRIETARY</span>
          <span>Z-SCORE VECTORS · DISCRIMINANT FUNCTION LOADINGS</span>
        </div>
      </div>
    </div>
  );
}
