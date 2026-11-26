import { Navigate, Route, Routes, Link } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import SolutionsPage from "./pages/SolutionsPage";
import MaintenancePage from "./pages/MaintenancePage";
import CasesPage from "./pages/CasesPage";
import ResourcesPage from "./pages/ResourcesPage";
import SupportPage from "./pages/SupportPage";
import AuditForm from "./components/AuditForm";
import { PageIntro } from "./components/UI";
export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/maintenance" element={<MaintenancePage />} />
        <Route path="/cases" element={<CasesPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route
          path="/contact"
          element={
            <>
              <PageIntro
                eyebrow="TECHNICAL CONSULTATION"
                title="현장 수질 진단 신청"
                description="현재 설비의 상태와 필요한 조건을 알려주세요."
              />
              <AuditForm />
            </>
          }
        />
        <Route
          path="/company"
          element={<Navigate to="/#engineering" replace />}
        />
        <Route
          path="/ro-solutions"
          element={<Navigate to="/solutions" replace />}
        />
        <Route
          path="/maintenance-om"
          element={<Navigate to="/maintenance" replace />}
        />
        <Route
          path="/case-studies"
          element={<Navigate to="/cases" replace />}
        />
        <Route
          path="/specs-docs"
          element={<Navigate to="/resources" replace />}
        />
        <Route
          path="/solutions/:slug"
          element={<Navigate to="/solutions" replace />}
        />
        <Route path="/cases/:slug" element={<Navigate to="/cases" replace />} />
        <Route
          path="*"
          element={
            <section className="section">
              <div className="container empty-state">
                <span className="eyebrow">404 / PAGE NOT FOUND</span>
                <h1>페이지를 찾을 수 없습니다.</h1>
                <p>주소를 확인하거나 홈에서 다시 시작해 주세요.</p>
                <Link className="button" to="/">
                  홈으로 돌아가기
                </Link>
              </div>
            </section>
          }
        />
      </Routes>
    </Layout>
  );
}
