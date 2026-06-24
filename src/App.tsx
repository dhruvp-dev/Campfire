import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ToastProvider } from './components/ui/Toast';
import { Logo } from './components/ui/Logo';

// Scroll to top helper component on route navigation
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

// Lazy loading route-based pages
const LandingPage = lazy(() => import('./pages/LandingPage'));
const FeedPage = lazy(() => import('./pages/FeedPage'));
const PostDetailPage = lazy(() => import('./pages/PostDetailPage'));
const ProfilePage = lazy(() => import('./pages/ProfilePage'));
const SignInPage = lazy(() => import('./pages/SignInPage'));
const SignUpPage = lazy(() => import('./pages/SignUpPage'));

// A thematic page loading fallback
function PageFallback() {
  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col justify-center items-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-3">
        <Logo variant="icon" size="lg" className="animate-bounce" />
        <p className="text-xs font-semibold text-muted-foreground animate-pulse">Loading campfire...</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ToastProvider>
        <div className="flex flex-col min-h-screen bg-background text-foreground font-sans antialiased selection:bg-primary/10 selection:text-primary">
          
          {/* Global Header */}
          <Header />

          {/* Render Route Body */}
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/feed" element={<FeedPage />} />
              <Route path="/post/:id" element={<PostDetailPage />} />
              <Route path="/profile/:username" element={<ProfilePage />} />
              <Route path="/signin" element={<SignInPage />} />
              <Route path="/signup" element={<SignUpPage />} />
              
              {/* Catch-all fallback redirecting to root */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>

          {/* Global Footer */}
          <Footer />

        </div>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
