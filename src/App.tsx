import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { LanguageProvider } from '@/contexts/LanguageContext';
import TopNavBar from './components/TopNavBar';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import NewOrder from './pages/NewOrder';
import Customers from './pages/Customers';
import Staff from './pages/Staff';
import Reports from './pages/Reports';
import Inventory from './pages/Inventory';
import Services from './pages/Services';
import Settings from './pages/Settings';
import Warranty from './pages/Warranty';
import Expenses from './pages/Expenses';
import AIChat from './pages/AIChat';
import DataSeeder from './components/DataSeeder';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <DataSeeder />
        <div className="min-h-screen bg-background text-foreground">
          <TopNavBar />
          <main className="pt-16 pb-20 lg:pb-0">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/orders" element={<Orders />} />
              <Route path="/orders/new" element={<NewOrder />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/inventory" element={<Inventory />} />
              <Route path="/services" element={<Services />} />
              <Route path="/staff" element={<Staff />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/warranty" element={<Warranty />} />
              <Route path="/expenses" element={<Expenses />} />
              <Route path="/ai-chat" element={<AIChat />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
          <Toaster />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
