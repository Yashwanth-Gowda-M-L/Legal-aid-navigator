import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import FloatingAssistant from "./components/FloatingAssistant";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import ChangePassword from "./pages/ChangePassword";
import Dashboard from "./pages/Dashboard";
import AiAssistant from "./pages/AiAssistant";
import FindHelp from "./pages/FindHelp";
import LegalIssueDetails from "./pages/LegalIssueDetails";
import KnowYourRights from "./pages/KnowYourRights";
import LegalDocuments from "./pages/LegalDocuments";
import EmergencyHelp from "./pages/EmergencyHelp";
import Contact from "./pages/Contact";

const App = () => (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="flex-1">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route
          path="/change-password"
          element={
            <ProtectedRoute>
              <ChangePassword />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/ai-assistant" element={<AiAssistant />} />
        <Route path="/find-help" element={<FindHelp />} />
        <Route path="/legal-help/:slug" element={<LegalIssueDetails />} />
        <Route path="/know-your-rights" element={<KnowYourRights />} />
        <Route path="/documents" element={<LegalDocuments />} />
        <Route path="/emergency" element={<EmergencyHelp />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </main>
    <FloatingAssistant />
    <Footer />
  </div>
);

export default App;
