import React, { useState, useEffect } from 'react';
import { User, Settings as SettingsIcon, AlertTriangle } from 'lucide-react';
import DeleteAccountModal from '../components/DeleteAccountModal'; // Import the new modal

const Settings = ({ user, onUpdateUser, onDeleteAccount }) => {
   const [tab, setTab] = useState('profile');
   const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);

   // Local state for the form inputs
   const [name, setName] = useState(user?.name || '');
   const [password, setPassword] = useState(''); // Keep empty initially

   // Handle Change Password Click
   const handleSaveChanges = () => {
      if (password && password.length < 8) {
         alert("Password must be at least 8 characters long.");
         return;
      }

      // Prepare update object
      const updates = { name }; // Always update name
      if (password) updates.password = password; // Only update password if user typed one

      onUpdateUser(updates);
      setPassword(''); // Clear password field after save
   };

   return (
      <div className="space-y-6">
         {/* Settings Tabs */}
         <div className="bg-gray-100 p-1 rounded-lg inline-flex mb-4">
            <button onClick={() => setTab('profile')} className={`px-4 py-2 text-sm font-medium rounded-md flex items-center gap-2 ${tab === 'profile' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
               <User className="w-4 h-4"/> Profile
            </button>
            <button onClick={() => setTab('preferences')} className={`px-4 py-2 text-sm font-medium rounded-md flex items-center gap-2 ${tab === 'preferences' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
               <SettingsIcon className="w-4 h-4"/> Preferences
            </button>
            <button onClick={() => setTab('account')} className={`px-4 py-2 text-sm font-medium rounded-md flex items-center gap-2 ${tab === 'account' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
               <AlertTriangle className="w-4 h-4 text-orange-400"/> Account
            </button>
         </div>

         {/* Tab Content */}
         <div className="bg-gray-100 border border-gray-200 rounded-xl p-6 min-h-[400px]">
            
            {/* Profile Tab */}
            {tab === 'profile' && (
               <div className="max-w-4xl">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">Profile Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                        <input 
                           type="text" 
                           value={name}
                           onChange={(e) => setName(e.target.value)}
                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 bg-white" 
                        />
                     </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                        <input 
                           type="email" 
                           defaultValue={user?.email || ''} 
                           disabled // Email usually shouldn't be changed easily in this simple demo
                           className="w-full px-4 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 cursor-not-allowed" 
                        />
                     </div>
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
                     <div className="flex gap-4">
                        <input 
                           type="password" 
                           placeholder="Enter new password"
                           value={password}
                           onChange={(e) => setPassword(e.target.value)}
                           className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 bg-white" 
                        />
                        <button 
                           onClick={handleSaveChanges}
                           className="px-4 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg hover:bg-gray-50 font-medium shadow-sm active:bg-gray-100"
                        >
                           Save Changes
                        </button>
                     </div>
                  </div>
               </div>
            )}

            {/* Preferences Tab */}
            {tab === 'preferences' && (
               <div className="max-w-4xl">
                  <h3 className="text-xl font-bold text-gray-800 mb-6">App Preferences</h3>
                  <div className="mb-6">
                     <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
                     <select className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white focus:ring-emerald-500 focus:border-emerald-500">
                        <option>USD Dollar (USD)</option>
                        <option>Euro (EUR)</option>
                        <option>British Pound (GBP)</option>
                     </select>
                  </div>
                  <div className="flex items-start gap-3">
                     <input type="checkbox" className="mt-1 w-4 h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500" />
                     <div>
                        <label className="block text-sm font-medium text-gray-800">Enable Email Notifications</label>
                        <p className="text-sm text-gray-500">Get notified about transactions</p>
                     </div>
                  </div>
               </div>
            )}

            {/* Account Tab */}
            {tab === 'account' && (
               <div className="bg-red-50 border border-red-100 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-red-600 mb-2">Danger Zone</h3>
                  <div className="flex justify-between items-center">
                     <div>
                        <h4 className="font-bold text-red-600">Delete Account</h4>
                        <p className="text-red-500 text-sm">This action cannot be undone</p>
                     </div>
                     <button 
                        onClick={() => setDeleteModalOpen(true)}
                        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium shadow-sm"
                     >
                        Delete Account
                     </button>
                  </div>
               </div>
            )}
         </div>

         {/* Delete Confirmation Modal */}
         <DeleteAccountModal 
            isOpen={isDeleteModalOpen}
            onClose={() => setDeleteModalOpen(false)}
            onConfirm={onDeleteAccount}
         />
      </div>
   );
};

export default Settings;