import React, { createContext, useContext, useReducer, useEffect, useCallback, useRef, useState } from 'react';
import { generateDemoData, defaultCategories, defaultSuppliers, DATA_VERSION } from './data';

// ─── Activity Feed ────────────────────────────────────────
function activityEntry(text) {
  return { id: Date.now().toString(36) + Math.random().toString(36).substr(2, 4), text, timestamp: new Date().toISOString() };
}

// ─── Initial State Builder ────────────────────────────────
function buildInitialState() {
  const saved = localStorage.getItem('inventoryAppState');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed._version === DATA_VERSION) return parsed;
    } catch (e) { /* corrupted, reset */ }
  }
  return resetToDemo();
}

function resetToDemo() {
  const { products, history } = generateDemoData();
  return {
    _version: DATA_VERSION,
    products,
    history,
    suppliers: defaultSuppliers,
    categories: defaultCategories,
    settings: {
      currency: '₹',
      lowStockThreshold: 20,
      tableDensity: 'default',
      darkMode: false,
    },
    activityLog: [
      activityEntry('System initialized with demo data'),
      activityEntry('45 products loaded across 8 categories'),
    ],
    deletedProducts: [], // For undo
  };
}

// ─── Reducer ──────────────────────────────────────────────
function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_PRODUCT': {
      const product = { ...action.payload, dateAdded: new Date().toISOString() };
      return {
        ...state,
        products: [...state.products, product],
        activityLog: [activityEntry(`Added product: ${product.name}`), ...state.activityLog].slice(0, 100),
      };
    }
    case 'UPDATE_PRODUCT': {
      return {
        ...state,
        products: state.products.map(p => p.id === action.payload.id ? { ...p, ...action.payload } : p),
        activityLog: [activityEntry(`Updated product: ${action.payload.name || action.payload.id}`), ...state.activityLog].slice(0, 100),
      };
    }
    case 'DELETE_PRODUCT': {
      const prod = state.products.find(p => p.id === action.payload);
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload),
        deletedProducts: prod ? [prod, ...state.deletedProducts].slice(0, 20) : state.deletedProducts,
        activityLog: [activityEntry(`Deleted product: ${prod?.name || action.payload}`), ...state.activityLog].slice(0, 100),
      };
    }
    case 'BULK_DELETE': {
      const ids = new Set(action.payload);
      const deleted = state.products.filter(p => ids.has(p.id));
      return {
        ...state,
        products: state.products.filter(p => !ids.has(p.id)),
        deletedProducts: [...deleted, ...state.deletedProducts].slice(0, 20),
        activityLog: [activityEntry(`Bulk deleted ${ids.size} products`), ...state.activityLog].slice(0, 100),
      };
    }
    case 'UNDO_DELETE': {
      const restored = state.deletedProducts[0];
      if (!restored) return state;
      return {
        ...state,
        products: [...state.products, restored],
        deletedProducts: state.deletedProducts.slice(1),
        activityLog: [activityEntry(`Restored product: ${restored.name}`), ...state.activityLog].slice(0, 100),
      };
    }
    case 'STOCK_ADJUST': {
      const { productId, type, qty, reason } = action.payload;
      const product = state.products.find(p => p.id === productId);
      if (!product) return state;
      let newQty = product.stockQuantity;
      if (type === 'IN') newQty += qty;
      else if (type === 'OUT') newQty = Math.max(0, newQty - qty);
      else newQty = qty; // SET
      const histEntry = {
        id: `hist-${Date.now().toString(36)}`,
        productId,
        date: new Date().toISOString(),
        type: type === 'SET' ? (qty >= product.stockQuantity ? 'IN' : 'OUT') : type,
        qtyChange: type === 'SET' ? Math.abs(qty - product.stockQuantity) : qty,
        reason: reason || 'Manual Adjustment',
        runningBalance: newQty,
      };
      return {
        ...state,
        products: state.products.map(p => p.id === productId ? { ...p, stockQuantity: newQty } : p),
        history: [histEntry, ...state.history],
        activityLog: [activityEntry(`Stock adjusted for ${product.name}: ${type} ${qty}`), ...state.activityLog].slice(0, 100),
      };
    }
    case 'BULK_STOCK_UPDATE': {
      // payload: [{ sku, qty }]
      const skuMap = {};
      action.payload.forEach(u => { skuMap[u.sku] = u.qty; });
      const newHistory = [];
      const updatedProducts = state.products.map(p => {
        if (skuMap[p.sku] !== undefined) {
          const newQty = skuMap[p.sku];
          newHistory.push({
            id: `hist-${Date.now().toString(36)}-${Math.random().toString(36).substr(2, 4)}`,
            productId: p.id,
            date: new Date().toISOString(),
            type: newQty >= p.stockQuantity ? 'IN' : 'OUT',
            qtyChange: Math.abs(newQty - p.stockQuantity),
            reason: 'Batch Update',
            runningBalance: newQty,
          });
          return { ...p, stockQuantity: newQty };
        }
        return p;
      });
      return {
        ...state,
        products: updatedProducts,
        history: [...newHistory, ...state.history],
        activityLog: [activityEntry(`Batch stock update: ${action.payload.length} SKUs`), ...state.activityLog].slice(0, 100),
      };
    }
    case 'BULK_PRICE_UPDATE': {
      const { ids, percent } = action.payload;
      const idSet = new Set(ids);
      return {
        ...state,
        products: state.products.map(p => {
          if (idSet.has(p.id)) {
            const newPrice = Math.round(p.unitPrice * (1 + percent / 100));
            return { ...p, unitPrice: Math.max(0, newPrice) };
          }
          return p;
        }),
        activityLog: [activityEntry(`Bulk price update: ${ids.length} products by ${percent}%`), ...state.activityLog].slice(0, 100),
      };
    }
    case 'ADD_SUPPLIER': {
      return {
        ...state,
        suppliers: [...state.suppliers, action.payload],
        activityLog: [activityEntry(`Added supplier: ${action.payload.name}`), ...state.activityLog].slice(0, 100),
      };
    }
    case 'UPDATE_SUPPLIER': {
      return {
        ...state,
        suppliers: state.suppliers.map(s => s.id === action.payload.id ? { ...s, ...action.payload } : s),
      };
    }
    case 'DELETE_SUPPLIER': {
      const sup = state.suppliers.find(s => s.id === action.payload);
      return {
        ...state,
        suppliers: state.suppliers.filter(s => s.id !== action.payload),
        activityLog: [activityEntry(`Deleted supplier: ${sup?.name || action.payload}`), ...state.activityLog].slice(0, 100),
      };
    }
    case 'ADD_CATEGORY': {
      if (state.categories.includes(action.payload)) return state;
      return {
        ...state,
        categories: [...state.categories, action.payload],
        activityLog: [activityEntry(`Added category: ${action.payload}`), ...state.activityLog].slice(0, 100),
      };
    }
    case 'RENAME_CATEGORY': {
      const { oldName, newName } = action.payload;
      return {
        ...state,
        categories: state.categories.map(c => c === oldName ? newName : c),
        products: state.products.map(p => p.category === oldName ? { ...p, category: newName } : p),
      };
    }
    case 'DELETE_CATEGORY': {
      return {
        ...state,
        categories: state.categories.filter(c => c !== action.payload),
        activityLog: [activityEntry(`Deleted category: ${action.payload}`), ...state.activityLog].slice(0, 100),
      };
    }
    case 'UPDATE_SETTINGS': {
      return { ...state, settings: { ...state.settings, ...action.payload } };
    }
    case 'IMPORT_DATA': {
      return { ...action.payload, _version: DATA_VERSION };
    }
    case 'RESET_DEMO': {
      return resetToDemo();
    }
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────
const AppContext = createContext();

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, null, buildInitialState);
  const [toasts, setToasts] = useState([]);
  const toastIdRef = useRef(0);

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('inventoryAppState', JSON.stringify(state));
  }, [state]);

  // Dark mode class on html
  useEffect(() => {
    if (state.settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.settings.darkMode]);

  const addToast = useCallback((message, type = 'info', undoAction = null) => {
    const id = ++toastIdRef.current;
    setToasts(prev => [...prev, { id, message, type, undoAction }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
    return id;
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch, toasts, addToast, removeToast }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
