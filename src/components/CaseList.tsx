import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { CASE_STUDIES } from "../data/roData";
import type { CaseStudy } from "../types";
export function CaseList({
  items = CASE_STUDIES.slice(0, 3),
}: {
  items?: CaseStudy[];
}) {
  return (
    <div className="case-list">
      {items.map((c) => (
        <Link className="case-row" to={`/cases?case=${c.id}`} key={c.id}>
          <span className="industry-label">{c.industry}</span>
          <div>
            <h3>{c.issue}</h3>
            <p>{c.action}</p>
          </div>
          <span className="case-result">
            <strong>{c.bottomMetric}</strong>
            <small>개선 결과 예시</small>
          </span>
          <ChevronRight size={18} />
        </Link>
      ))}
    </div>
  );
}
