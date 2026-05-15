import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { AppProvider, useApp } from './store';
import { ToastContainer } from './components/ui';
import { cn, getStockStatus } from './utils';
import Dashboard from './components/Dashboard';
import Products from './components/Products';
import Inventory from './components/Inventory';
import Suppliers from './components/Suppliers';
import Reports from './components/Reports';
import Settings from './components/Settings';
import {
  LayoutDashboard, Package, Warehouse, ClipboardList, BarChart3, Users, Settings as SettingsIcon,
  ChevronLeft, ChevronRight, Bell, User, Menu
} from 'lucide-react';
import './index.css';

const VIEWS = {
  dashboard: { label: 'Dashboard', icon: LayoutDashboard },
  products: { label: 'Products', icon: Package },
  inventory: { label: 'Inventory', icon: Warehouse },
  orders: { label: 'Orders', icon: ClipboardList },
  reports: { label: 'Reports', icon: BarChart3 },
  suppliers: { label: 'Suppliers', icon: Users },
  settings: { label: 'Settings', icon: SettingsIcon },
};

function AppShell() {
  const { state, toasts, removeToast, dispatch, addToast } = useApp();
  const [view, setView] = useState(() => {
    const hash = window.location.hash.replace('#', '') || 'dashboard';
    return VIEWS[hash] ? hash : 'dashboard';
  });
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Hash-based routing
  useEffect(() => {
    window.location.hash = view;
  }, [view]);

  useEffect(() => {
    const handler = () => {
      const hash = window.location.hash.replace('#', '') || 'dashboard';
      if (VIEWS[hash]) setView(hash);
    };
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e) => {
      if (e.ctrlKey && e.key === 'n') {
        e.preventDefault();
        setView('products');
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  // Low stock badge count
  const lowStockCount = useMemo(() => {
    return state.products.filter(p => {
      const s = getStockStatus(p, state.settings.lowStockThreshold);
      return s === 'Low Stock' || s === 'Out of Stock';
    }).length;
  }, [state.products, state.settings.lowStockThreshold]);

  const handleNavigate = useCallback((v) => {
    setView(v);
    setMobileMenuOpen(false);
  }, []);

  const handleUndo = useCallback(() => {
    dispatch({ type: 'UNDO_DELETE' });
    addToast('Product restored', 'success');
  }, [dispatch, addToast]);

  const renderView = () => {
    switch (view) {
      case 'dashboard': return <Dashboard onNavigate={handleNavigate} />;
      case 'products': return <Products />;
      case 'inventory': return <Inventory />;
      case 'reports': return <Reports />;
      case 'suppliers': return <Suppliers />;
      case 'settings': return <Settings />;
      case 'orders': return (
        <div className="p-6 animate-fade-in">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Orders</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Order management is tightly integrated with inventory.</p>
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-8 text-center">
            <Warehouse className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
            <p className="text-slate-600 dark:text-slate-400 text-sm">Use the <button onClick={() => setView('inventory')} className="text-indigo-500 hover:underline font-medium">Inventory</button> section to process stock in/out with reason codes (Purchase, Sale, Return, etc.) which effectively tracks orders.</p>
          </div>
        </div>
      );
      default: return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={cn(
        'fixed lg:static z-50 h-full flex flex-col bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 shadow-xl lg:shadow-none',
        sidebarOpen ? 'w-64' : 'w-[72px]',
        mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}>
        {/* Logo */}
        <div className={cn('flex items-center gap-3 px-5 py-5 border-b border-slate-100 dark:border-slate-800', !sidebarOpen && 'justify-center px-3')}>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 shrink-0">
            <Package className="w-5 h-5 text-white" />
          </div>
          {sidebarOpen && (
            <div className="animate-fade-in">
              <h1 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">InvenTrack</h1>
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">Pro v2.0</p>
            </div>
          )}
        </div>

        {/* Nav Items */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {Object.entries(VIEWS).map(([key, { label, icon: Icon }]) => {
            const isActive = view === key;
            const showBadge = key === 'inventory' && lowStockCount > 0;
            return (
              <button key={key} onClick={() => handleNavigate(key)}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative group',
                  isActive
                    ? 'bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white',
                  !sidebarOpen && 'justify-center px-0'
                )}>
                <Icon className={cn('w-5 h-5 shrink-0', isActive && 'text-indigo-500')} />
                {sidebarOpen && <span>{label}</span>}
                {showBadge && (
                  <span className={cn(
                    'flex items-center justify-center min-w-[18px] h-[18px] rounded-full bg-red-500 text-white text-[10px] font-bold',
                    sidebarOpen ? 'ml-auto' : 'absolute -top-1 -right-1'
                  )}>
                    {lowStockCount}
                  </span>
                )}
                {!sidebarOpen && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-slate-800 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition whitespace-nowrap z-50">
                    {label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Collapse Toggle */}
        <div className="px-3 py-2 hidden lg:block">
          <button onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
            {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            {sidebarOpen && 'Collapse'}
          </button>
        </div>

        {/* User */}
        <div className={cn('px-4 py-4 border-t border-slate-100 dark:border-slate-800', !sidebarOpen && 'px-3')}>
          <div className={cn('flex items-center gap-3', !sidebarOpen && 'justify-center')}>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center shrink-0 shadow-md">
              <User className="w-4 h-4 text-white" />
            </div>
            {sidebarOpen && (
              <div className="animate-fade-in min-w-0">
                <p className="text-sm font-semibold text-slate-800 dark:text-white truncate">Admin User</p>
                <p className="text-[11px] text-slate-400">Administrator</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Bar (mobile) */}
        <div className="lg:hidden flex items-center justify-between px-4 py-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30">
          <button onClick={() => setMobileMenuOpen(true)}
            className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Package className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-bold text-slate-900 dark:text-white">InvenTrack</span>
          </div>
          <div className="relative">
            <Bell className="w-5 h-5 text-slate-500" />
            {lowStockCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] font-bold flex items-center justify-center">{lowStockCount > 9 ? '9+' : lowStockCount}</span>
            )}
          </div>
        </div>

        {/* Page content */}
        <div className="min-h-full">
          {renderView()}
        </div>
      </main>

      {/* Toast Container */}
      <ToastContainer toasts={toasts} removeToast={removeToast} onUndo={handleUndo} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
