import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { AuditPage } from "./pages/AuditPage";
import { DashboardPage } from "./pages/DashboardPage";
import { ExpensesPage } from "./pages/ExpensesPage";
import { LoginPage } from "./pages/LoginPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ForecastPage } from "./pages/ForecastPage";
import { PolicyPage } from "./pages/PolicyPage";
import { RiskHeatmapPage } from "./pages/RiskHeatmapPage";
import { AnomalyPage } from "./pages/AnomalyPage";
import { BudgetPlannerPage } from "./pages/BudgetPlannerPage";
import { CurrencyIntelPage } from "./pages/CurrencyIntelPage";
import { ExecutiveReportPage } from "./pages/ExecutiveReportPage";
import { LandingPage } from "./pages/LandingPage";
import { ModuleShowcasePage } from "./pages/ModuleShowcasePage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { ModulesPage } from "./pages/ModulesPage";

const wrap = (Page) => (
  <ProtectedRoute>
    <Layout>
      <Page />
    </Layout>
  </ProtectedRoute>
);

const App = () => (
  <Routes>
    {/* ── Public ── */}
    <Route path="/"              element={<LandingPage />} />
    <Route path="/modules"        element={<ModulesPage />} />
    <Route path="/module/:slug"   element={<ModuleShowcasePage />} />
    <Route path="/about"          element={<AboutPage />} />
    <Route path="/contact"        element={<ContactPage />} />
    <Route path="/login"          element={<LoginPage />} />

    {/* ── Protected Core ── */}
    <Route path="/dashboard"  element={wrap(DashboardPage)} />
    <Route path="/expenses"   element={wrap(ExpensesPage)} />
    <Route path="/forecast"   element={wrap(ForecastPage)} />
    <Route path="/policy"     element={wrap(PolicyPage)} />
    <Route path="/audit"      element={wrap(AuditPage)} />
    <Route path="/profile"    element={wrap(ProfilePage)} />

    {/* ── Advanced Modules ── */}
    <Route path="/risk-heatmap"     element={wrap(RiskHeatmapPage)} />
    <Route path="/anomaly"          element={wrap(AnomalyPage)} />
    <Route path="/budget-planner"   element={wrap(BudgetPlannerPage)} />
    <Route path="/currency-intel"   element={wrap(CurrencyIntelPage)} />
    <Route path="/executive-report" element={wrap(ExecutiveReportPage)} />

    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default App;
