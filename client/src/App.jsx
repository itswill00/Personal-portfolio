import {
  Background3D,
  ErrorBoundary,
  Footer,
  LiquidGlassFilter,
  Loading,
  Navbar,
} from "@/components/index";
import { useSEO } from "@/hooks/useSEO";
import { initSmoothScroll, scrollToTop } from "@/utils/smoothScroll";
import {
  AnimatePresence,
  LazyMotion,
  MotionConfig,
  domAnimation,
  m,
} from "framer-motion";
import { Suspense, lazy, useEffect } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import Home from "./pages/Home";
const About = lazy(() => import("./pages/About"));
const Skills = lazy(() => import("./pages/Skills"));
const Projects = lazy(() => import("./pages/Projects"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

const EASE = [0.22, 1, 0.36, 1];

function AppLayout() {
  useSEO();
  const location = useLocation();

  useEffect(() => initSmoothScroll(), []);

  useEffect(() => {
    scrollToTop(true);
  }, [location.pathname]);

  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
    <div className="min-h-dvh flex flex-col">
      <ErrorBoundary fallback={null}>
        <LiquidGlassFilter />
        {!window.location.search.includes("nogl") && (
        <Background3D
          raysColor="#7c6cff"
          raysSpeed={0.7}
          lightSpread={1.6}
          rayLength={2.6}
          fadeDistance={1.3}
          saturation={1.25}
          mouseInfluence={0.18}
          noiseAmount={0.06}
          distortion={0.02}
        />
        )}
      </ErrorBoundary>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="flex-grow">
        <ErrorBoundary>
          <Suspense fallback={<Loading />}>
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={location.pathname}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: EASE }}
              >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
              </m.div>
            </AnimatePresence>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
    </MotionConfig>
    </LazyMotion>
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
