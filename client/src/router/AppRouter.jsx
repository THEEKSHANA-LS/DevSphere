import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Pages
import LandingPage from '@/pages/LandingPage';
import HomePage from '@/pages/HomePage';
import LoginPage from '@/pages/auth/LoginPage';
import RegisterPage from '@/pages/auth/RegisterPage';
import ArticlesPage from '@/pages/articles/ArticlesPage';
import ArticlePage from '@/pages/articles/ArticlePage';
import CreateArticlePage from '@/pages/articles/CreateArticlePage';
import QuestionsPage from '@/pages/questions/QuestionsPage';
import QuestionPage from '@/pages/questions/QuestionPage';
import AskQuestionPage from '@/pages/questions/AskQuestionPage';
import SnippetsPage from '@/pages/snippets/SnippetsPage';
import CreateSnippetPage from '@/pages/snippets/CreateSnippetPage';
import ProfilePage from '@/pages/user/ProfilePage';
import SettingsPage from '@/pages/user/SettingsPage';
import SearchPage from '@/pages/SearchPage';
import ExplorePage from '@/pages/ExplorePage';
import AIToolsPage from '@/pages/AIToolsPage';
import AdminDashboard from '@/pages/admin/AdminDashboard';

// Layouts
import AppLayout from '@/components/layout/AppLayout';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

// Base Layout (for pages without sidebars, e.g., Landing, Auth)
const BaseLayout = ({ children }) => (
  <div className="min-h-screen flex flex-col bg-surface-50 dark:bg-surface-950">
    <Navbar />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);

// Protected Route wrapper
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((s) => s.auth);
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

// Admin Route wrapper
const AdminRoute = ({ children }) => {
  const { user, isAuthenticated } = useSelector((s) => s.auth);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (user?.role !== 'admin') return <Navigate to="/" replace />;
  return children;
};

const AppRouter = () => {
  const { isAuthenticated } = useSelector((s) => s.auth);

  return (
    <BrowserRouter>
      <Routes>
        {/* Auth pages - no layout */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Landing page for unauthenticated, Home for authenticated */}
        <Route path="/" element={
          isAuthenticated ? (
            <AppLayout><HomePage /></AppLayout>
          ) : (
            <BaseLayout><LandingPage /></BaseLayout>
          )
        } />

        {/* Public routes */}
        <Route path="/explore" element={<AppLayout><ExplorePage /></AppLayout>} />
        <Route path="/trending" element={<AppLayout><ExplorePage /></AppLayout>} />
        <Route path="/articles" element={<AppLayout><ArticlesPage /></AppLayout>} />
        <Route path="/article/:slug" element={<AppLayout><ArticlePage /></AppLayout>} />
        <Route path="/questions" element={<AppLayout><QuestionsPage /></AppLayout>} />
        <Route path="/question/:id" element={<AppLayout><QuestionPage /></AppLayout>} />
        <Route path="/snippets" element={<AppLayout><SnippetsPage /></AppLayout>} />
        <Route path="/profile/:username" element={<AppLayout><ProfilePage /></AppLayout>} />
        <Route path="/search" element={<AppLayout><SearchPage /></AppLayout>} />

        {/* Protected routes */}
        <Route path="/create/article" element={<AppLayout><ProtectedRoute><CreateArticlePage /></ProtectedRoute></AppLayout>} />
        <Route path="/ask-question" element={<AppLayout><ProtectedRoute><AskQuestionPage /></ProtectedRoute></AppLayout>} />
        <Route path="/create/snippet" element={<AppLayout><ProtectedRoute><CreateSnippetPage /></ProtectedRoute></AppLayout>} />
        <Route path="/settings" element={<AppLayout><ProtectedRoute><SettingsPage /></ProtectedRoute></AppLayout>} />
        <Route path="/ai-tools" element={<AppLayout><ProtectedRoute><AIToolsPage /></ProtectedRoute></AppLayout>} />

        {/* Admin routes */}
        <Route path="/admin/dashboard" element={<AppLayout><AdminRoute><AdminDashboard /></AdminRoute></AppLayout>} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRouter;
