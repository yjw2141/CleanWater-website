import { useEffect, useId, useRef, useState } from "react";
import { Pause, Play, Droplets, Cpu, FlaskConical, Leaf } from "./icons";
import "./water-circulation.css";

const industries = ["반도체·전자", "제약·바이오", "식품·정밀화학"];

function FlowDiagram({ vertical }: { vertical: boolean }) {
  const id = useId();
  const routes = vertical
    ? [
        "M180 190V246Q180 260 166 260H74Q60 260 60 274V332",
        "M180 190V332",
        "M180 190V246Q180 260 194 260H286Q300 260 300 274V332",
      ]
    : [
        "M290 210H360Q380 210 380 190V100Q380 80 400 80H492",
        "M290 210H492",
        "M290 210H360Q380 210 380 230V320Q380 340 400 340H492",
      ];
  const feed = vertical ? "M180 44V132" : "M38 210H190";
  return (
    <svg
      viewBox={vertical ? "0 0 360 416" : "0 0 600 420"}
      className={vertical ? "circulation-mobile" : "circulation-desktop"}
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={`${id}-grid`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r=".7" fill="#dce3e9" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}-grid)`} />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={feed} className="circulation-pipe feed" />
        <path d={feed} pathLength="100" className="flow-packet feed-packet" />
        {routes.map((d, i) => (
          <g key={d}>
            <path d={d} className="circulation-pipe" />
            <path
              d={d}
              pathLength="100"
              className={`flow-packet packet-${i}`}
            />
            <path
              d={d}
              pathLength="100"
              className={`flow-packet packet-${i} second-packet`}
            />
          </g>
        ))}
      </g>
      <g transform={vertical ? "translate(180 24)" : "translate(38 210)"}>
        <circle r="6" fill="#fff" stroke="#a5b5c2" strokeWidth="1.5" />
        <text
          x={vertical ? 20 : 0}
          y={vertical ? 5 : -25}
          textAnchor={vertical ? "start" : "middle"}
          className="flow-label"
        >
          원수
        </text>
      </g>
      <g transform={vertical ? "translate(180 164)" : "translate(240 210)"}>
        <circle r="66" fill="#fff" stroke="#edf1f4" />
        <circle r="51" className="purification-ring" />
        <rect
          x="-39"
          y="-32"
          width="78"
          height="64"
          rx="12"
          fill="#fff"
          stroke="#c7dbe4"
        />
        <g fill="none" stroke="#5d98ab" strokeWidth="1.5">
          <Droplets x={-13} y={-22} size={26} color="var(--sap-primary)" />
        </g>
        <text y="23" textAnchor="middle" className="purification-label">
          RO + EDI
        </text>
        <text
          y={vertical ? -80 : 93}
          textAnchor="middle"
          className="flow-label"
        >
          순수·초순수 제조
        </text>
      </g>
      {industries.map((name, i) => {
        const x = vertical ? 60 + i * 120 : 516;
        const y = vertical ? 352 : 80 + i * 130;
        return (
          <g key={name} transform={`translate(${x} ${y})`}>
            <circle r="28" className={`industry-halo halo-${i}`} />
            <rect
              x="-24"
              y="-24"
              width="48"
              height="48"
              rx="10"
              fill="#fff"
              stroke="#d8e2e9"
            />
            <g
              fill="none"
              stroke="#7795ab"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {i === 0 ? (
                <Cpu x={-14} y={-14} size={28} color="var(--sap-primary)" />
              ) : i === 1 ? (
                <FlaskConical
                  x={-14}
                  y={-14}
                  size={28}
                  color="var(--sap-primary)"
                />
              ) : (
                <Leaf x={-14} y={-14} size={28} color="var(--sap-primary)" />
              )}
            </g>
            <text y="46" textAnchor="middle" className="industry-label-svg">
              {name}
            </text>
          </g>
        );
      })}
      <text
        x={vertical ? 180 : 240}
        y={vertical ? 410 : 398}
        textAnchor="middle"
        className="diagram-caption"
      >
        정화된 물, 산업을 잇는 흐름
      </text>
    </svg>
  );
}

export default function WaterCirculation() {
  const ref = useRef<HTMLElement>(null);
  const [paused, setPaused] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    const visibility = () => setHidden(document.hidden);
    sync();
    visibility();
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver(([entry]) =>
      setOffscreen(!entry.isIntersecting),
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", visibility);
      observer.disconnect();
    };
  }, []);
  return (
    <figure
      ref={ref}
      className={`water-circulation ${paused || offscreen || hidden || reduced ? "motion-paused" : ""}`}
    >
      <div className="circulation-heading">
        <span>THE FLOW THAT CONNECTS INDUSTRIES</span>
        <button
          type="button"
          className="flow-toggle"
          disabled={reduced}
          aria-pressed={paused}
          onClick={() => setPaused((v) => !v)}
          aria-label={
            reduced
              ? "동작 줄이기 설정으로 애니메이션 정지"
              : paused
                ? "물 흐름 애니메이션 재생"
                : "물 흐름 애니메이션 일시정지"
          }
        >
          {paused || reduced ? <Play size={13} /> : <Pause size={13} />}
          <span>{reduced ? "정적 보기" : paused ? "재생" : "일시정지"}</span>
        </button>
      </div>
      <div
        role="img"
        aria-label="원수가 RO·EDI 정화 공정을 거쳐 순수·초순수가 된 뒤 반도체·전자, 제약·바이오, 식품·정밀화학 산업으로 공급되는 흐름"
      >
        <FlowDiagram vertical={false} />
        <FlowDiagram vertical />
      </div>
      <figcaption>
        <span className="circulation-key" />
        PURE WATER. CONNECTED INDUSTRIES.
      </figcaption>
    </figure>
  );
}
