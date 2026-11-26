import { Link } from "react-router-dom";
import {
  Factory,
  FlaskConical,
  Activity,
  RefreshCw,
  Settings2,
  Wrench,
  Plus,
} from "lucide-react";
import { SERVICES } from "../data/roData";
const icons = [Factory, FlaskConical, Activity, RefreshCw, Settings2, Wrench];
export default function ServiceList() {
  const paths: Record<string, string> = {
    "ro-solutions": "/solutions",
    "maintenance-om": "/maintenance",
    "specs-docs": "/resources",
    support: "/support",
  };
  return (
    <div className="service-list">
      {SERVICES.map((s, i) => {
        const Icon = icons[i];
        return (
          <Link
            key={s.id}
            to={paths[s.targetRoute] ?? "/solutions"}
            className="service-row"
          >
            <Icon size={25} strokeWidth={1.6} />
            <div>
              <h3>{s.title.replace("24/7 ", "")}</h3>
              <p>{s.description}</p>
            </div>
            <Plus className="service-plus" size={18} />
          </Link>
        );
      })}
    </div>
  );
}
