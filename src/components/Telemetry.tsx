import { useState } from "react";
import { Activity, ChevronDown, ShieldCheck } from "lucide-react";
import { TELEMETRY_SITES } from "../data/roData";
import { Link } from "react-router-dom";
export default function Telemetry({
  expanded = false,
}: {
  expanded?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const site = TELEMETRY_SITES[index];
  return (
    <div className={`telemetry ${expanded ? "telemetry-expanded" : ""}`}>
      <div className="telemetry-head">
        <span>
          <Activity size={17} />
          RO 시스템 운영 현황
        </span>
        <span className="demo-label">DEMO DATA</span>
      </div>
      <div className="site-select-row">
        <div>
          <span className="field-caption">모니터링 사업장 · 예시</span>
          <label
            className="sr-only"
            htmlFor={expanded ? "plant-expanded" : "plant-home"}
          >
            사업장 선택
          </label>
          <select
            id={expanded ? "plant-expanded" : "plant-home"}
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
          >
            {TELEMETRY_SITES.map((s, i) => (
              <option key={s.id} value={i}>
                {s.location} ·{" "}
                {["반도체 공정", "바이오 공정", "담수화 공정"][i]}
              </option>
            ))}
          </select>
        </div>
        <span className="status-badge">
          <span />
          정상 운전
        </span>
      </div>
      <div className="uptime">
        <div>
          <span className="field-caption">설비 가동률</span>
          <strong>
            {site.uptime}
            <span>UPTIME</span>
          </strong>
        </div>
        <span className="mini-chart" aria-hidden="true">
          {[35, 45, 40, 56, 51, 63, 61, 74, 67, 82, 79, 91].map((h, i) => (
            <i key={i} style={{ height: `${h}%` }} />
          ))}
        </span>
      </div>
      <div className="telemetry-metrics">
        {[
          ["현재 차압", site.dpNumeric.toFixed(2), "bar"],
          ["회수율", site.recoveryRate.toFixed(1), "%"],
          ["수온", site.temperatureC.toFixed(1), "°C"],
        ].map(([a, b, c]) => (
          <div key={a}>
            <span>{a}</span>
            <strong>
              {b}
              <small>{c}</small>
            </strong>
          </div>
        ))}
      </div>
      <div className="conductivity">
        <span>생산수 전기전도도</span>
        <strong>
          {site.permeateConductivity} <small>μS/cm</small>
        </strong>
      </div>
      {expanded && (
        <div className="trend-chart">
          <div className="chart-title">
            <h3>최근 6주 차압 추이</h3>
            <span>단위: bar · 예시</span>
          </div>
          <svg
            viewBox="0 0 600 160"
            role="img"
            aria-label={`${site.location} 최근 6주 차압 ${site.dpHistory.map((d) => d.dp).join(", ")} bar`}
          >
            <g stroke="#e5e7eb">
              {[30, 70, 110].map((y) => (
                <line key={y} x1="30" x2="580" y1={y} y2={y} />
              ))}
            </g>
            <polyline
              fill="none"
              stroke="#2463a5"
              strokeWidth="2.5"
              points={site.dpHistory
                .map((d, i) => `${30 + i * 110},${130 - (d.dp - 1) * 120}`)
                .join(" ")}
            />
            {site.dpHistory.map((d, i) => (
              <g key={d.day}>
                <circle
                  cx={30 + i * 110}
                  cy={130 - (d.dp - 1) * 120}
                  r="4"
                  fill="white"
                  stroke="#2463a5"
                  strokeWidth="2"
                />
                <text
                  x={30 + i * 110}
                  y="155"
                  textAnchor="middle"
                  fill="#737a85"
                  fontSize="12"
                >
                  {d.day}
                </text>
              </g>
            ))}
          </svg>
        </div>
      )}
      <div className="telemetry-foot">
        <span>
          <ShieldCheck size={14} />
          로컬 데이터 · 실제 설비 연결 없음
        </span>
        {!expanded && (
          <Link to="/maintenance">
            상세 보기 <ChevronDown size={14} />
          </Link>
        )}
      </div>
    </div>
  );
}
