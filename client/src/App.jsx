import {
  Background3D,
  ErrorBoundary,
  Footer,
  LiquidGlassFilter,
  Loading,
  Navbar,
} from "@/components/index";
import { useSEO } from "@/hooks/useSEO";
import { useVisitorTracking } from "@/hooks/useVisitorTracking";
import { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Skills = lazy(() => import("./pages/Skills"));
const Projects = lazy(() => import("./pages/Projects"));
const Contact = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

function AppLayout() {
  useSEO();
  useVisitorTracking();

  return (
    <div className="min-h-screen flex flex-col">
      <ErrorBoundary fallback={null}>
        <LiquidGlassFilter />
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
      </ErrorBoundary>
      <Navbar />
      <main className="flex-grow">
        <ErrorBoundary>
          <Suspense fallback={<Loading />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>
      <Footer />
    </div>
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
