import React, { useState } from 'react';
import { 
  Users, 
  ShieldAlert, 
  UserCheck, 
  Lock, 
  Settings, 
  Plus, 
  Check, 
  X,
  Sliders,
  Sparkles
} from 'lucide-react';
import { RBACMatrixRow, RBACUser } from '../types';
import { initialRBACMatrix, initialRBACUsers } from '../data';

export default function RBACView() {
  const [matrix, setMatrix] = useState<RBACMatrixRow[]>(initialRBACMatrix);
  const [users, setUsers] = useState<RBACUser[]>(initialRBACUsers);
  const [activeSubTab, setActiveSubTab] = useState<'USERS' | 'MATRIX'>('MATRIX');
  const [showAddUserModal, setShowAddUserModal] = useState<boolean>(false);

  // Form states to add new user
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState('Pharmacist');

  const handleToggleUserActive = (userId: string) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, active: !u.active } : u));
  };

  const handleAddUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail) return;

    const newUser: RBACUser = {
      id: `user-${Date.now()}`,
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      department: 'Central Pharmacy',
      time: 'Just Now',
      active: true,
      status: 'NORMAL'
    };

    setUsers([...users, newUser]);
    setShowAddUserModal(false);
    setNewUserName('');
    setNewUserEmail('');
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Overview Banner Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-[#dde3ea]">
        <div>
          <span className="text-[10px] uppercase font-extrabold text-[#414754] tracking-wider font-mono">Access Governance</span>
          <h2 className="text-lg font-extrabold text-[#0d47a1] tracking-tight">User Access Management</h2>
        </div>

        {/* Add staff entry trigger */}
        <button
          onClick={() => setShowAddUserModal(true)}
          className="bg-[#1a73e8] hover:bg-[#1a73e8]/90 text-white font-bold py-2 px-4 rounded-lg text-xs flex items-center gap-1.5 cursor-pointer shadow-sm shadow-[#1a73e8]/25 transition-all"
        >
          <Plus className="w-4 h-4" /> Add New User
        </button>
      </div>

      {/* Tabs navigation list */}
      <div className="flex gap-4 border-b border-[#dde3ea]">
        <button
          onClick={() => setActiveSubTab('USERS')}
          className={`py-3 text-[11px] font-extrabold tracking-wider uppercase border-b-2 transition-all cursor-pointer ${
            activeSubTab === 'USERS' 
              ? 'border-[#1a73e8] text-[#1a73e8]' 
              : 'border-transparent text-[#414754] hover:text-[#1a73e8]'
          }`}
        >
          Users List
        </button>
        <button
          onClick={() => setActiveSubTab('MATRIX')}
          className={`py-3 text-[11px] font-extrabold tracking-wider uppercase border-b-2 transition-all cursor-pointer ${
            activeSubTab === 'MATRIX' 
              ? 'border-[#1a73e8] text-[#1a73e8]' 
              : 'border-transparent text-[#414754] hover:text-[#1a73e8]'
          }`}
        >
          Roles & Permissions
        </button>
      </div>

      {activeSubTab === 'MATRIX' ? (
        /* Screen 3 matrix representation */
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-[#dde3ea] shadow-sm overflow-hidden">
            {/* Header section credit */}
            <div className="p-4 bg-[#f0f4f8] border-b border-[#dde3ea] flex justify-between items-center">
              <div>
                <h3 className="font-extrabold text-sm text-[#0d47a1]">RBAC Matrix (Section 8.E)</h3>
                <p className="text-[11px] text-[#414754] mt-0.5 font-semibold">Define global access levels for system-wide clinical credentials</p>
              </div>
              <button 
                onClick={() => alert("Audit log of access roles exported successfully to central directory.")}
                className="bg-white text-[#1a73e8] border border-[#dde3ea] py-1.5 px-3 rounded-lg text-[10px] font-bold cursor-pointer hover:bg-gray-50 flex items-center gap-1 shadow-sm"
              >
                <Sliders className="w-3.5 h-3.5" /> Audit Role Changes
              </button>
            </div>

            {/* Matrix Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-semibold border-collapse">
                <thead>
                  <tr className="bg-[#f0f4f8]/50 border-b border-[#dde3ea] text-[10px] font-extrabold text-gray-500 uppercase tracking-widest">
                    <th className="py-3 px-4">Resource / Data Point</th>
                    <th className="py-3 px-3">Pharmacist</th>
                    <th className="py-3 px-3">Admin</th>
                    <th className="py-3 px-3">Auditor</th>
                    <th className="py-3 px-4">Nurse (External)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {matrix.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50/50 text-[#101c29]">
                      <td className="py-4 px-4 font-bold">
                        <div className="flex flex-col">
                          <span>{row.resource}</span>
                          <span className="text-[10px] text-gray-400 mt-0.5 font-medium">{row.description}</span>
                        </div>
                      </td>
                      
                      {/* Badge cells with semantic colors */}
                      <td className="py-4 px-3">
                        <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold ${
                          row.pharmacist === 'Full Write' ? 'bg-[#dde9fb] text-[#1a73e8]' : 'bg-[#eef4ff] text-[#005bc0]'
                        }`}>
                          {row.pharmacist}
                        </span>
                      </td>

                      <td className="py-4 px-3">
                        <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold ${
                          row.admin === 'No Access' ? 'bg-[#ffdad6] text-[#ba1a1a]' : 
                          row.admin === 'View Only' ? 'bg-[#eef4ff] text-[#005bc0]' : 'bg-[#dde9fb] text-[#1a73e8]'
                        }`}>
                          {row.admin}
                        </span>
                      </td>

                      <td className="py-4 px-3">
                        <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold ${
                          row.auditor === 'Full Write' ? 'bg-[#dde9fb] text-[#1a73e8]' : 'bg-[#eef4ff] text-[#005bc0]'
                        }`}>
                          {row.auditor}
                        </span>
                      </td>

                      <td className="py-4 px-4">
                        <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-bold ${
                          row.nurse === 'No Access' ? 'bg-[#ffdad6] text-[#ba1a1a]' : 'bg-[#eef4ff] text-[#005bc0]'
                        }`}>
                          {row.nurse}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Active Doctor Session Item beneath table */}
          {users.slice(0, 1).map((user) => (
            <div 
              key={user.id}
              className="bg-white p-4 rounded-xl border border-[#dde3ea] shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-semibold"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#dde2f4] flex items-center justify-center font-bold text-[#0d47a1]">
                  BS
                </div>
                <div>
                  <p className="font-bold text-[#101c29] text-xs">{user.name}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5 font-medium">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div>
                  <span className="bg-[#eef4ff] text-[#005bc0] px-2.5 py-1 rounded text-[10px] font-bold border border-blue-100">
                    {user.role}
                  </span>
                </div>

                <div className="text-gray-400">
                  {user.department}
                </div>

                <div className="text-gray-400 font-mono text-[11px]">
                  {user.time}
                </div>

                {/* Switch Toggle */}
                <div className="flex items-center gap-2 font-mono">
                  <span className="text-[10px] text-gray-400">Active Toggle</span>
                  <button
                    onClick={() => handleToggleUserActive(user.id)}
                    className={`w-11 h-6 rounded-full p-1 transition-all cursor-pointer ${
                      user.active ? 'bg-[#1a73e8]' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`bg-white w-4 h-4 rounded-full shadow-sm transition-all transform ${
                      user.active ? 'translate-x-5' : 'translate-x-0'
                    }`}></div>
                  </button>
                </div>

                <div>
                  <span className="bg-green-50 text-[#008678] border border-green-200 rounded-full py-0.5 px-3 font-extrabold text-[9px] uppercase tracking-wide">
                    {user.status}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* Create Custom Role panel component */}
          <div className="bg-white p-5 rounded-2xl border border-dashed border-[#1a73e8]/40 bg-[#1a73e8]/2/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex gap-3 items-start">
              <div className="bg-[#dde9fb] p-2.5 rounded-xl text-[#1a73e8]">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-xs text-[#0d47a1]">Create Custom Role</p>
                <p className="text-[11px] font-medium text-[#414754] mt-0.5 leading-relaxed">
                  Need specialized permissions? Define a new customized role matrix with specific HIPAA data granularity.
                </p>
              </div>
            </div>
            
            <button
              onClick={() => alert("Launching Secure custom credentials matrix policy wizard...")}
              className="bg-white hover:bg-gray-50 text-[#1a73e8] border border-[#1a73e8] py-2 px-4 rounded-lg text-xs font-bold shrink-0 transition-colors shadow-sm cursor-pointer"
            >
              Configure
            </button>
          </div>

        </div>
      ) : (
        /* Detailed list of active users state */
        <div className="bg-white rounded-2xl border border-[#dde3ea] shadow-sm overflow-hidden text-xs">
          <div className="p-4 bg-[#f0f4f8] border-b border-[#dde3ea]">
            <h3 className="font-bold text-xs text-[#0d47a1] uppercase">Registered Hospital Personnel</h3>
          </div>
          <div className="divide-y divide-[#dde3ea]">
            {users.map((u) => (
              <div key={u.id} className="p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <p className="font-extrabold text-[#101c29]">{u.name}</p>
                  <p className="text-gray-400 font-medium text-[10px] mt-0.5">{u.email} • {u.department}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-bold text-gray-500 uppercase">Role:</span>
                  <span className="bg-[#dde2f4] text-[#161c28] px-2.5 py-0.5 rounded font-extrabold text-[10px] uppercase">
                    {u.role}
                  </span>
                  
                  {/* Active Toggle */}
                  <button
                    onClick={() => handleToggleUserActive(u.id)}
                    className={`w-9 h-5 rounded-full p-0.5 transition-all cursor-pointer ${
                      u.active ? 'bg-[#1a73e8]' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`bg-white w-4 h-4 rounded-full shadow transition-all transform ${
                      u.active ? 'translate-x-4' : 'translate-x-0'
                    }`}></div>
                  </button>
                  
                  <span className={`inline-block border text-[8px] tracking-wide font-extrabold px-2 py-0.5 rounded-full ${
                    u.active 
                      ? 'bg-green-50 border-green-200 text-green-600' 
                      : 'bg-red-50 border-red-200 text-red-500'
                  }`}>
                    {u.active ? 'ACTIVE' : 'INACTIVE'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add New User Dialog popup Overlay */}
      {showAddUserModal && (
        <div className="fixed inset-0 bg-[#101c29]/75 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <form 
            onSubmit={handleAddUserSubmit}
            className="bg-white rounded-2xl max-w-sm w-full p-6 space-y-4 shadow-2xl relative border-t-4 border-[#1a73e8]"
          >
            <h3 className="font-extrabold text-sm text-[#0d47a1]">Register Clinical User</h3>
            
            <div className="space-y-3 font-semibold text-xs">
              <div className="space-y-1">
                <label className="text-[#414754]">Full Personnel Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Dr. Jennifer Melfi" 
                  value={newUserName}
                  onChange={(e) => setNewUserName(e.target.value)}
                  className="w-full bg-gray-50 border border-[#dde3ea] p-2.5 rounded-lg text-xs font-semibold text-[#101c29]" 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#414754]">PharmaCore Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="e.g. j.melfi@pharmacore.ai" 
                  value={newUserEmail}
                  onChange={(e) => setNewUserEmail(e.target.value)}
                  className="w-full bg-gray-50 border border-[#dde3ea] p-2.5 rounded-lg text-xs font-semibold text-[#101c29]" 
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#414754]">Standard System Role</label>
                <select 
                  value={newUserRole}
                  onChange={(e) => setNewUserRole(e.target.value)}
                  className="w-full bg-gray-50 border border-[#dde3ea] p-2 rounded-lg text-xs font-semibold text-[#101c29]"
                >
                  <option>Pharmacist</option>
                  <option>Doctor</option>
                  <option>System Admin</option>
                  <option>Clinical Auditor</option>
                  <option>Nurse (External)</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button 
                type="submit"
                className="flex-1 bg-[#1a73e8] hover:bg-[#1a73e8]/90 text-white font-bold text-xs py-2 rounded-lg cursor-pointer"
              >
                Enroll User
              </button>
              <button 
                type="button" 
                onClick={() => setShowAddUserModal(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-500 font-bold text-xs py-2 px-3 rounded-lg cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
