import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";
import { SitePreloader } from "./components/SitePreloader";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LenisProvider from "./providers/LenisProvider";
import ProjectDetails from "./pages/projects/ProjectDetails";
import ProjectsListing from "./pages/projects/ProjectsListing";
import Gallery from "./pages/Gallery";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import Layout from "./components/Layout";
import AdminDashboard from "./pages/admin/AdminDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LenisProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <SitePreloader />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Admin - edit all details, no login required */}
            <Route path="/admin" element={<AdminDashboard />} />

            {/* Main site routes */}
              <Route element={<Layout />}>
                <Route path="/" element={<Index />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/projects" element={<ProjectsListing />} />
                <Route path="/projects/:id" element={<ProjectDetails />} />

                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </LenisProvider>
  </QueryClientProvider>
);

export default App;
