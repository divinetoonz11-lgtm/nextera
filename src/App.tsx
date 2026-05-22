import React from "react";
import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import TechnologyPage from "./pages/TechnologyPage";
import RoadmapPage from "./pages/RoadmapPage";
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/LoginPage";
import UserDashboard from "./pages/UserDashboard";

import UserWalletPage from "./pages/UserWalletPage";
import UserDepositPage from "./pages/UserDepositPage";
import UserWithdrawalPage from "./pages/UserWithdrawalPage";
import UserIncomePage from "./pages/UserIncomePage";
import UserTeamPage from "./pages/UserTeamPage";
import UserDirectsPage from "./pages/UserDirectsPage";
import UserLevelTreePage from "./pages/UserLevelTreePage";
import UserRewardsPage from "./pages/UserRewardsPage";
import UserRankIncomePage from "./pages/UserRankIncomePage";
import UserAchievementPage from "./pages/UserAchievementPage";
import UserKycPage from "./pages/UserKycPage";
import UserSupportPage from "./pages/UserSupportPage";
import UserNotificationsPage from "./pages/UserNotificationsPage";

import BscEcosystemPage from "./pages/BscEcosystemPage";
import FAQPage from "./pages/FAQPage";

import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsPage from "./pages/TermsPage";
import RefundPolicyPage from "./pages/RefundPolicyPage";
import DisclaimerPage from "./pages/DisclaimerPage";

function AppLayout() {
  const location = useLocation();

  const isUserPanel = [
    "/dashboard",
    "/wallet",
    "/deposit",
    "/withdrawal",
    "/income",
    "/team",
    "/directs",
    "/level-tree",
    "/daily-rewards",
    "/rank-income",
    "/achievement-rewards",
    "/kyc",
    "/support",
    "/notifications",
  ].includes(location.pathname);

  return (
    <>
      {!isUserPanel && <Header />}

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/technology" element={<TechnologyPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/bsc-ecosystem" element={<BscEcosystemPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/wallet" element={<UserWalletPage />} />
        <Route path="/deposit" element={<UserDepositPage />} />
        <Route path="/withdrawal" element={<UserWithdrawalPage />} />
        <Route path="/income" element={<UserIncomePage />} />
        <Route path="/team" element={<UserTeamPage />} />
        <Route path="/directs" element={<UserDirectsPage />} />
        <Route path="/level-tree" element={<UserLevelTreePage />} />
        <Route path="/daily-rewards" element={<UserRewardsPage />} />
        <Route path="/rank-income" element={<UserRankIncomePage />} />
        <Route path="/achievement-rewards" element={<UserAchievementPage />} />
        <Route path="/kyc" element={<UserKycPage />} />
        <Route path="/support" element={<UserSupportPage />} />
        <Route path="/notifications" element={<UserNotificationsPage />} />

        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/refund-policy" element={<RefundPolicyPage />} />
        <Route path="/disclaimer" element={<DisclaimerPage />} />
      </Routes>

      {!isUserPanel && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;