import { lazy, Suspense, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Container } from '@/components/layout/Container';
import { HomePage } from '@/pages/HomePage';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

const ProjectCaseStudyPage = lazy(() =>
  import('@/pages/ProjectCaseStudyPage').then((module) => ({
    default: module.ProjectCaseStudyPage,
  }))
);

const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((module) => ({
    default: module.NotFoundPage,
  }))
);

function RouteFallback() {
  return (
    <Container size="narrow" className="py-20">
      <p className="font-mono text-xs text-ink-tertiary">Loading…</p>
    </Container>
  );
}

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useDocumentMeta(pathname);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <RouteEffects />
        <Layout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route
                path="/projects/nexusmind"
                element={<ProjectCaseStudyPage slug="nexusmind" />}
              />
              <Route
                path="/projects/ai-safe"
                element={<ProjectCaseStudyPage slug="ai-safe" />}
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;