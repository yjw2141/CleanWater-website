import { useState } from "react";
import { Droplets, Filter, Gauge, Layers3, Sparkles } from "lucide-react";
import { PROCESS_STAGES } from "../data/roData";
const icons = [Droplets, Filter, Gauge, Layers3, Sparkles];
export default function ProcessFlow() {
  const [active, setActive] = useState(3);
  const stage = PROCESS_STAGES[active];
  return (
    <div className="process-flow">
      <div className="process-top">
        <h3>표준 RO 공정 흐름</h3>
        <span>각 공정을 선택해 확인하세요</span>
      </div>
      <div className="process-stages" aria-label="RO 공정 단계">
        {PROCESS_STAGES.map((s, i) => {
          const Icon = icons[i];
          return (
            <button
              type="button"
              key={s.step}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={i === active ? "active" : ""}
            >
              <span className="process-icon">
                <Icon size={23} strokeWidth={1.7} />
              </span>
              <span className="process-name">{s.step.split(". ")[1]}</span>
              <span className="process-subtitle">{s.title}</span>
            </button>
          );
        })}
      </div>
      <div className="process-description" aria-live="polite">
        <span className="process-description-label">{stage.subtitle}</span>
        <p>{stage.details}</p>
        <span className="process-sensors">
          계측 항목 · {stage.sensors.join(" / ")}
        </span>
      </div>
    </div>
  );
}
