import React, { useState } from 'react';

// Import Components
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import AddTransactionModal from './components/AddTransactionModal';
import AddCategoryModal from './components/AddCategoryModal';
import SignOutModal from './components/SignOutModal';
import DeleteAccountModal from './components/DeleteAccountModal';

// Import Pages
import Dashboard from './pages/Dashboard';
import Transactions from './pages/Transactions';
import Categories from './pages/Categories';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import AuthPage from './pages/AuthPage';

// Import Initial Data
import { transactionData } from './data/mockData';

function App() {
  // 1. SESSION STATE
  const [currentUser, setCurrentUser] = useState(() => {
    const savedSession = sessionStorage.getItem('finance_current_session');
    return savedSession ? JSON.parse(savedSession) : null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!sessionStorage.getItem('finance_current_session');
  });

  // 2. DATA STATES
  const [transactions, setTransactions] = useState(transactionData);
  
  // --- UPDATED CATEGORY LIST ---
  // This list matches your request exactly.
  const [categories, setCategories] = useState([
    // Income Types
    { id: 1, name: 'Salary', type: 'income', color: 'green' },
    { id: 2, name: 'Freelance', type: 'income', color: 'blue' },
    
    // Expense Types
    { id: 3, name: 'Shopping', type: 'expense', color: 'purple' },
    { id: 4, name: 'Rent', type: 'expense', color: 'red' },
    { id: 5, name: 'Utilities', type: 'expense', color: 'yellow' },
    { id: 6, name: 'Entertainment', type: 'expense', color: 'orange' },
    { id: 7, name: 'Travel', type: 'expense', color: 'cyan' },
    { id: 8, name: 'Education', type: 'expense', color: 'indigo' },
    { id: 9, name: 'Health', type: 'expense', color: 'red' },
    { id: 10, name: 'Transportation', type: 'expense', color: 'blue' },
    { id: 11, name: 'Other', type: 'expense', color: 'gray' },
  ]);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [isTransactionModalOpen, setTransactionModalOpen] = useState(false);
  const [isCategoryModalOpen, setCategoryModalOpen] = useState(false);
  const [isSignOutModalOpen, setSignOutModalOpen] = useState(false);

  // --- ACTIONS ---

  const handleLogin = (userData) => {
    sessionStorage.setItem('finance_current_session', JSON.stringify(userData)); 
    setCurrentUser(userData);
    setIsAuthenticated(true);
    setActiveTab('dashboard'); 
  };

  const confirmLogout = () => {
    sessionStorage.removeItem('finance_current_session'); 
    setIsAuthenticated(false);
    setCurrentUser(null);
    setSignOutModalOpen(false);
  };

  const handleUpdateUser = (updatedData) => {
    const allUsers = JSON.parse(localStorage.getItem('finance_users') || '[]');
    const updatedUsers = allUsers.map(u => 
        u.email === currentUser.email ? { ...u, ...updatedData } : u
    );
    localStorage.setItem('finance_users', JSON.stringify(updatedUsers));
    
    const newSessionData = { ...currentUser, ...updatedData };
    sessionStorage.setItem('finance_current_session', JSON.stringify(newSessionData));
    setCurrentUser(newSessionData);
    alert("Profile updated successfully!");
  };

  const handleDeleteAccount = () => {
    const allUsers = JSON.parse(localStorage.getItem('finance_users') || '[]');
    const remainingUsers = allUsers.filter(u => u.email !== currentUser.email);
    localStorage.setItem('finance_users', JSON.stringify(remainingUsers));
    
    sessionStorage.removeItem('finance_current_session');
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  const handleAddTransaction = (newTx) => {
    const transaction = {
      id: transactions.length + 1, 
      ...newTx,
      amount: parseFloat(newTx.amount)
    };
    setTransactions([transaction, ...transactions]);
    setTransactionModalOpen(false);
  };

  const handleAddCategory = (newCat) => {
    const category = {
      id: categories.length + 1,
      ...newCat
    };
    setCategories([...categories, category]);
    setCategoryModalOpen(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': 
        return <Dashboard 
                  user={currentUser} 
                  transactions={transactions}
                  onAddTransactionClick={() => setTransactionModalOpen(true)} 
               />;
      case 'transactions': 
        return <Transactions 
                  transactions={transactions}
                  onAddTransactionClick={() => setTransactionModalOpen(true)} 
               />;
      case 'categories': 
        return <Categories 
                  categories={categories}
                  onAddCategoryClick={() => setCategoryModalOpen(true)} 
               />;
      case 'analytics': 
        return <Analytics transactions={transactions} />;
      case 'settings': 
        return <Settings 
                  user={currentUser} 
                  onUpdateUser={handleUpdateUser} 
                  onDeleteAccount={handleDeleteAccount} 
               />;
      default: 
        return <Dashboard user={currentUser} transactions={transactions} onAddTransactionClick={() => setTransactionModalOpen(true)} />;
    }
  };

  if (!isAuthenticated) {
    return <AuthPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans text-gray-900">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onSignOut={() => setSignOutModalOpen(true)} 
      />
      
      <div className="flex-1 ml-64 transition-all duration-300 relative">
        <Header 
            title={activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} 
            user={currentUser}
            onSignOut={() => setSignOutModalOpen(true)} 
        />
        <main className="p-8 max-w-7xl mx-auto">
          {renderContent()}
        </main>

        <AddTransactionModal 
          isOpen={isTransactionModalOpen} 
          onClose={() => setTransactionModalOpen(false)} 
          onAdd={handleAddTransaction}
          categories={categories} // IMPORTANT: Passing the list here
        />
        <AddCategoryModal 
          isOpen={isCategoryModalOpen} 
          onClose={() => setCategoryModalOpen(false)} 
          onAdd={handleAddCategory}
        />
        <SignOutModal 
          isOpen={isSignOutModalOpen}
          onClose={() => setSignOutModalOpen(false)}
          onConfirm={confirmLogout}
        />
      </div>
    </div>
  );
}

export default App;