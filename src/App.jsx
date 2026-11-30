import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Suspense, lazy, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import LoadingSpinner from './components/LoadingSpinner';
import PageTransition from './components/PageTransition';
import ScrollProgress from './components/ScrollProgress';
import BackButton from './components/BackButton';
import { AskMeProvider } from './context/AskMeContext';
import AskMeDock from './components/askme/AskMeDock';

// Lazy load components
const Home = lazy(() => import('./components/Home'));
const About = lazy(() => import('./components/About'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const Certificates = lazy(() => import('./components/Certificates'));
const Contact = lazy(() => import('./components/Contact'));

const ROUTE_TITLES = {
  '/': 'Aung · DevSecOps',
  '/about': 'About · Aung Myat Kyaw',
  '/skills': 'Skills · Aung Myat Kyaw',
  '/experiences': 'Experience · Aung Myat Kyaw',
  '/certificates': 'Certificates · Aung Myat Kyaw',
  '/contact': 'Contact · Aung Myat Kyaw',
};

function NotFound() {
  return (
    <div className="container mx-auto px-4 py-24 max-w-xl text-center">
      <div className="bento-tile items-center py-10">
        <p className="text-xs font-mono text-primary-500 mb-2">{'// HTTP 404'}</p>
        <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-3">Route Not Found</h2>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
          That endpoint isn&apos;t registered in this portfolio. Head back home or ask the AI agent for what you&apos;re looking for.
        </p>
        <Link to="/" className="btn-primary inline-block">
          Return Home
        </Link>
      </div>
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    document.title = ROUTE_TITLES[location.pathname] || '404 · Aung Myat Kyaw';
  }, [location.pathname]);

  return (
    <AnimatePresence mode='wait'>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <PageTransition>
            <Home />
          </PageTransition>
        } />
        <Route path="/about" element={
          <PageTransition>
            <BackButton />
            <About />
          </PageTransition>
        } />
        <Route path="/skills" element={
          <PageTransition>
            <BackButton />
            <Skills />
          </PageTransition>
        } />
        <Route path="/experiences" element={
          <PageTransition>
            <BackButton />
            <Projects />
          </PageTransition>
        } />
        <Route path="/certificates" element={
          <PageTransition>
            <BackButton />
            <Certificates />
          </PageTransition>
        } />
        <Route path="/contact" element={
          <PageTransition>
            <BackButton />
            <Contact />
          </PageTransition>
        } />
        <Route path="*" element={
          <PageTransition>
            <NotFound />
          </PageTransition>
        } />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <AskMeProvider>
        <div className="min-h-screen bg-gray-100 dark:bg-slate-950 transition-colors duration-200 flex flex-col">
          <ScrollProgress />
          <Navbar />
          <main className="flex-grow relative">
            <Suspense fallback={<LoadingSpinner />}>
              <AnimatedRoutes />
            </Suspense>
          </main>
          <Footer />
          <ScrollToTop />
          <AskMeDock />
        </div>
      </AskMeProvider>
    </Router>
  );
}

export default App;
