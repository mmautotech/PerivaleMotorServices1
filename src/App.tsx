import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./components/pages/HomePage";
import { ServicesPage } from "./components/pages/ServicesPage";
import { AboutPage } from "./components/pages/AboutPage";
import { BlogPage } from "./components/pages/BlogPage";
import { ContactPage } from "./components/pages/ContactPage";

// Blog articles
import { Article1 } from "./components/articles/Article1";
import { Article3 } from "./components/articles/Article3";
import { Article2 } from "./components/articles/ArticleMOT";
import ArticleSerpentineBeltsReplacement from "./components/articles/ArticleSerpentineBeltsReplacement";
import { ArticleAirConditioning } from "./components/articles/ArticleAirConditioning";
import { ArticleCambeltWaterPump } from "./components/articles/ArticleCambeltWaterPump";
import { ArticleClutchReplacement } from "./components/articles/ArticleClutchReplacement";
import { ArticleDiagnostics } from "./components/articles/ArticleDiagnostics";
import { ArticleEngineReplacement } from "./components/articles/ArticleEngineReplacement";
import { ArticleExhaustEmissions } from "./components/articles/ArticleExhaustEmissions";
import { ArticleFullService } from "./components/articles/ArticleFullService";
import { ArticleGearboxTransmission } from "./components/articles/ArticleGearboxTransmission";
import { ArticleInterimService } from "./components/articles/ArticleInterimService";
import { ArticleMajorService } from "./components/articles/ArticleMajorService";
import { ArticleMOTTesting } from "./components/articles/ArticleMOTTesting";
import { ArticleTimingChain } from "./components/articles/ArticleTimingChain";
import { ArticleTurboReplacement } from "./components/articles/ArticleTurboReplacement";
import { ArticleTyresBrakes } from "./components/articles/ArticleTyresBrakes";
import { ArticleVehicleRecovery } from "./components/articles/ArticleVehicleRecovery";
import { ArticleWheelAlignment } from "./components/articles/ArticleWheelAlignment";

// ----------------------------
// Scroll to top on route change
// ----------------------------
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// ----------------------------
// Main App Component
// ----------------------------
export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          {/* Main pages */}
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<BlogPageWrapper />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Blog articles */}
          <Route path="/blog/car-warning-signs" element={<Article1Wrapper />} />
          <Route path="/blog/mot-requirements" element={<ArticleMOTWrapper />} />
          <Route path="/blog/winter-care" element={<Article3Wrapper />} />
          <Route path="/blog/serpentine-belts-replacement" element={<ArticleSerpentineWrapper />} />
          <Route path="/blog/air-conditioning" element={<ArticleAirConditioningWrapper />} />
          <Route path="/blog/cambelt-water-pump" element={<ArticleCambeltWaterPumpWrapper />} />
          <Route path="/blog/clutch-replacement" element={<ArticleClutchReplacementWrapper />} />
          <Route path="/blog/diagnostics" element={<ArticleDiagnosticsWrapper />} />
          <Route path="/blog/engine-replacement" element={<ArticleEngineReplacementWrapper />} />
          <Route path="/blog/exhaust-emissions" element={<ArticleExhaustEmissionsWrapper />} />
          <Route path="/blog/full-service" element={<ArticleFullServiceWrapper />} />
          <Route path="/blog/gearbox-transmission" element={<ArticleGearboxTransmissionWrapper />} />
          <Route path="/blog/interim-service" element={<ArticleInterimServiceWrapper />} />
          <Route path="/blog/major-service" element={<ArticleMajorServiceWrapper />} />
          <Route path="/blog/mot-testing" element={<ArticleMOTTestingWrapper />} />
          <Route path="/blog/timing-chain" element={<ArticleTimingChainWrapper />} />
          <Route path="/blog/turbo-replacement" element={<ArticleTurboReplacementWrapper />} />
          <Route path="/blog/tyres-brakes" element={<ArticleTyresBrakesWrapper />} />
          <Route path="/blog/vehicle-recovery" element={<ArticleVehicleRecoveryWrapper />} />
          <Route path="/blog/wheel-alignment" element={<ArticleWheelAlignmentWrapper />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

// ----------------------------
// Blog Page Wrapper
// ----------------------------
function BlogPageWrapper() {
  const navigate = useNavigate();
  const handleArticleClick = (slug: string) => navigate(`/blog/${slug}`);
  return <BlogPage onArticleClick={handleArticleClick} />;
}

// ----------------------------
// Article Wrappers with Back button
// ----------------------------
function Article1Wrapper() {
  const navigate = useNavigate();
  return <Article1 onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleMOTWrapper() {
  const navigate = useNavigate();
  return <Article2 onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function Article3Wrapper() {
  const navigate = useNavigate();
  return <Article3 onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleSerpentineWrapper() {
  const navigate = useNavigate();
  return <ArticleSerpentineBeltsReplacement onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleAirConditioningWrapper() {
  const navigate = useNavigate();
  return <ArticleAirConditioning onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleCambeltWaterPumpWrapper() {
  const navigate = useNavigate();
  return <ArticleCambeltWaterPump onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleClutchReplacementWrapper() {
  const navigate = useNavigate();
  return <ArticleClutchReplacement onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleDiagnosticsWrapper() {
  const navigate = useNavigate();
  return <ArticleDiagnostics onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleEngineReplacementWrapper() {
  const navigate = useNavigate();
  return <ArticleEngineReplacement onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleExhaustEmissionsWrapper() {
  const navigate = useNavigate();
  return <ArticleExhaustEmissions onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleFullServiceWrapper() {
  const navigate = useNavigate();
  return <ArticleFullService onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleGearboxTransmissionWrapper() {
  const navigate = useNavigate();
  return <ArticleGearboxTransmission onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleInterimServiceWrapper() {
  const navigate = useNavigate();
  return <ArticleInterimService onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleMajorServiceWrapper() {
  const navigate = useNavigate();
  return <ArticleMajorService onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleMOTTestingWrapper() {
  const navigate = useNavigate();
  return <ArticleMOTTesting onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleTimingChainWrapper() {
  const navigate = useNavigate();
  return <ArticleTimingChain onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleTurboReplacementWrapper() {
  const navigate = useNavigate();
  return <ArticleTurboReplacement onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleTyresBrakesWrapper() {
  const navigate = useNavigate();
  return <ArticleTyresBrakes onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleVehicleRecoveryWrapper() {
  const navigate = useNavigate();
  return <ArticleVehicleRecovery onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}

function ArticleWheelAlignmentWrapper() {
  const navigate = useNavigate();
  return <ArticleWheelAlignment onBack={() => navigate("/blog")} onArticleClick={(slug) => navigate(`/blog/${slug}`)} />;
}
