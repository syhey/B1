
import React, { useState } from 'react';
import { Lock, ShieldAlert, ArrowLeft, KeyRound } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === '1234') {
      onLoginSuccess();
    } else {
      setError(true);
      setPassword('');
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-blue-600"></div>
      
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 text-blue-600 rounded-2xl mb-4 rotate-3 hover:rotate-0 transition-transform duration-300 shadow-inner">
          <Lock className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-black text-gray-800">เข้าสู่ระบบเจ้าหน้าที่</h2>
        <p className="text-gray-500 text-sm mt-1">กรุณายืนยันตัวตนเพื่อเข้าสู่แผงควบคุม</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-5">
        <div>
          <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">ชื่อผู้ใช้ (Username)</label>
          <input
            required
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium"
            placeholder="ระบุชื่อผู้ใช้"
          />
        </div>
        <div>
          <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2 ml-1">รหัสผ่าน (Password)</label>
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none transition-all font-medium"
            placeholder="••••••••"
          />
        </div>

        {error && (
          <div className="flex items-center space-x-2 text-red-600 bg-red-50 p-4 rounded-xl animate-shake border border-red-100">
            <ShieldAlert className="w-5 h-5 flex-shrink-0" />
            <span className="text-sm font-bold">ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง</span>
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-blue-700 text-white font-black py-4 px-6 rounded-2xl hover:bg-blue-800 active:scale-[0.98] transition-all shadow-xl shadow-blue-200 flex items-center justify-center text-lg"
        >
          <KeyRound className="w-5 h-5 mr-2" />
          เข้าสู่ระบบ
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-gray-50">
        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100">
          <p className="text-[10px] font-bold text-amber-700 uppercase tracking-wider mb-1 flex items-center">
            <ShieldAlert className="w-3 h-3 mr-1" /> ข้อมูลสำหรับทดสอบระบบ
          </p>
          <p className="text-xs text-amber-600">
            Username: <span className="font-mono font-bold">admin</span> | Password: <span className="font-mono font-bold">1234</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
