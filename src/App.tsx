import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { HomePage } from "./components/pages/HomePage";
import { ServicesPage } from "./components/pages/ServicesPage";
import { AboutPage } from "./components/pages/AboutPage";
import { BlogPage } from "./components/pages/BlogPage";
import { ContactPage } from "./components/pages/ContactPage";

// ✅ Blog articles
import { Article1 } from "./components/articles/Article1";
import { Article2 } from "./components/articles/ArticleMOT";
import { Article3 } from "./components/articles/Article3";

// ✅ Service-specific SEO articles
import { ArticleMOTTesting } from "./components/articles/ArticleMOTTesting";
import { ArticleFullService } from "./components/articles/ArticleFullService";
import { ArticleInterimService } from "./components/articles/ArticleInterimService";
import { ArticleMajorService } from "./components/articles/ArticleMajorService";
import { ArticleDiagnostics } from "./components/articles/ArticleDiagnostics";
import { ArticleClutchReplacement } from "./components/articles/ArticleClutchReplacement";
import { ArticleTimingChain } from "./components/articles/ArticleTimingChain";
import { ArticleTurboReplacement } from "./components/articles/ArticleTurboReplacement";
import { ArticleEngineReplacement } from "./components/articles/ArticleEngineReplacement";
import { ArticleGearboxTransmission } from "./components/articles/ArticleGearboxTransmission";
import { ArticleCambeltWaterPump } from "./components/articles/ArticleCambeltWaterPump";
import { ArticleAirConditioning } from "./components/articles/ArticleAirConditioning";
import { ArticleExhaustEmissions } from "./components/articles/ArticleExhaustEmissions";
import { ArticleTyresBrakes } from "./components/articles/ArticleTyresBrakes";
import { ArticleWheelAlignment } from "./components/articles/ArticleWheelAlignment";
import { ArticleVehicleRecovery } from "./components/articles/ArticleVehicleRecovery";

type Page =
  | "home"
  | "services"
  | "about"
  | "blog"
  | "contact"
  // Blog articles
  | "car-warning-signs"
  | "mot-requirements"
  | "winter-care"
  // Service SEO articles
  | "mot-testing"
  | "full-service"
  | "interim-service"
  | "major-service"
  | "diagnostics"
  | "clutch-replacement"
  | "timing-chain"
  | "turbo-replacement"
  | "engine-replacement"
  | "gearbox-transmission"
  | "cambelt-water-pump"
  | "air-conditioning"
  | "exhaust-emissions"
  | "tyres-brakes"
  | "wheel-alignment"
  | "vehicle-recovery";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navigateTo = (page: Page) => setCurrentPage(page);
  const navigateToArticle = (slug: string) => setCurrentPage(slug as Page);

  return (
    <div className="min-h-screen">
      <Header currentPage={currentPage} onNavigate={navigateTo} />

      <main>
        {/* Main Pages */}
        {currentPage === "home" && <HomePage onNavigate={navigateTo} />}
        {currentPage === "services" && <ServicesPage />}
        {currentPage === "about" && <AboutPage />}
        {currentPage === "blog" && (
          <BlogPage onArticleClick={navigateToArticle} />
        )}
        {currentPage === "contact" && <ContactPage />}

        {/* Blog Articles */}
        {currentPage === "car-warning-signs" && (
          <Article1
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "mot-requirements" && (
          <Article2
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "winter-care" && (
          <Article3
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}

        {/* ✅ Service Articles (All unified prop structure) */}
        {currentPage === "mot-testing" && (
          <ArticleMOTTesting
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "full-service" && (
          <ArticleFullService
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "interim-service" && (
          <ArticleInterimService
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "major-service" && (
          <ArticleMajorService
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "diagnostics" && (
          <ArticleDiagnostics
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "clutch-replacement" && (
          <ArticleClutchReplacement
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "timing-chain" && (
          <ArticleTimingChain
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "turbo-replacement" && (
          <ArticleTurboReplacement
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "engine-replacement" && (
          <ArticleEngineReplacement
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "gearbox-transmission" && (
          <ArticleGearboxTransmission
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "cambelt-water-pump" && (
          <ArticleCambeltWaterPump
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "air-conditioning" && (
          <ArticleAirConditioning
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "exhaust-emissions" && (
          <ArticleExhaustEmissions
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "tyres-brakes" && (
          <ArticleTyresBrakes
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "wheel-alignment" && (
          <ArticleWheelAlignment
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
        {currentPage === "vehicle-recovery" && (
          <ArticleVehicleRecovery
            onBack={() => navigateTo("blog")}
            onArticleClick={navigateToArticle}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}
