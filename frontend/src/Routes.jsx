import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import MainChatInterface from './pages/main-chat-interface';
import { SidebarProvider } from './contexts/SidebarContext';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <SidebarProvider>
          <ScrollToTop />
          <RouterRoutes>
            {/* Define your route here */}
            <Route path="/" element={<MainChatInterface />} />
            <Route path="/main-chat-interface" element={<MainChatInterface />} />
            <Route path="*" element={<NotFound />} />
          </RouterRoutes>
        </SidebarProvider>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
