import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import TaxServices from "@/pages/tax-services";
import BusinessServices from "@/pages/business-services";
import FinancialServices from "@/pages/financial-services";
import RepresentationServices from "@/pages/representation-services";
import Resources from "@/pages/resources";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/tax-services" component={TaxServices} />
      <Route path="/business-services" component={BusinessServices} />
      <Route path="/financial-services" component={FinancialServices} />
      <Route path="/representation-services" component={RepresentationServices} />
      <Route path="/representation" component={RepresentationServices} />
      <Route path="/resources" component={Resources} />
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
