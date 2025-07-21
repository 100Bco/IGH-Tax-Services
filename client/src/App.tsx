import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import TaxServices from "@/pages/tax-services";
import BusinessServices from "@/pages/business-services";
import Resources from "@/pages/resources";
import PrivacyPolicy from "@/pages/privacy-policy";
import TermsOfUse from "@/pages/terms-of-use";
import Accessibility from "@/pages/accessibility";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/tax" component={TaxServices} />
      <Route path="/business" component={BusinessServices} />

      <Route path="/resources" component={Resources} />
      <Route path="/privacy-policy" component={PrivacyPolicy} />
      <Route path="/terms-of-use" component={TermsOfUse} />
      <Route path="/accessibility" component={Accessibility} />
      {/* Legacy routes for SEO compatibility */}
      <Route path="/tax-services" component={TaxServices} />
      <Route path="/business-services" component={BusinessServices} />
      <Route path="/representation-services" component={TaxServices} />
      <Route path="/representation" component={TaxServices} />
      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
