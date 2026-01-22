
import React, { useState, useEffect, useCallback } from 'react';
import StudentForm from './components/StudentForm';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import StudentHistory from './components/StudentHistory';
import StatisticsDashboard from './components/StatisticsDashboard';
import { StudentRecord, NurseInfo } from './types';
import { GOOGLE_SHEET_URL, SEVERITY_CONFIG, STATUS_CONFIG, DEFAULT_NURSE } from './constants';
import { Layout, Users, Stethoscope, Lock, History, BarChart2, PhoneCall, AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<'student' | 'student-history' | 'statistics' | 'admin-login' | 'admin-dashboard'>('student');
  const [records, setRecords] = useState<StudentRecord[]>([]);
  const [nurse, setNurse] = useState<NurseInfo>(DEFAULT_NURSE);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  useEffect(() => {
    const savedRecords = localStorage.getItem('ptc_medical_records');
    if (savedRecords) {
      try { setRecords(JSON.parse(savedRecords)); } catch (e) { console.error(e); }
    }
    const savedNurse = localStorage.getItem('ptc_nurse_info');
    if (savedNurse) {
      try { setNurse(JSON.parse(savedNurse)); } catch (e) { console.error(e); }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ptc_medical_records', JSON.stringify(records));
  }, [records]);

  useEffect(() => {
    localStorage.setItem('ptc_nurse_info', JSON.stringify(nurse));
  }, [nurse]);

  const syncRecordToSheet = useCallback(async (record: StudentRecord) => {
    if (!GOOGLE_SHEET_URL || GOOGLE_SHEET_URL.trim() === "" || !GOOGLE_SHEET_URL.startsWith("http")) return;

    try {
      const payload = {
        // NO ID SENT HERE
        timestamp: new Date(record.createdAt).toLocaleString('th-TH'),
        studentId: record.studentId,
        fullName: record.fullName,
        grade: `${record.grade}/${record.room}`,
        department: record.department,
        symptoms: record.symptoms,
        severity: SEVERITY_CONFIG[record.severity].label,
        status: STATUS_CONFIG[record.status].label,
        notes: record.treatmentNotes || '-'
      };

      await fetch(GOOGLE_SHEET_URL.trim(), {
        method: 'POST',
        mode: 'no-cors', 
        headers: { 'Content-Type': 'text/plain' },
        body: JSON.stringify(payload)
      });
    } catch (error) {
      console.error("Sync Error:", error);
    }
  }, []);

  const handleAddRecord = (record: StudentRecord) => {
    setRecords(prev => [record, ...prev]);
    syncRecordToSheet(record);
  };

  const handleUpdateRecord = (updatedRecord: StudentRecord) => {
    setRecords(prev => prev.map(r => r.id === updatedRecord.id ? updatedRecord : r));
    syncRecordToSheet(updatedRecord);
  };

  const handleUpdateNurse = (newNurse: NurseInfo) => {
    setNurse(newNurse);
  };

  const handleLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    setView('admin-dashboard');
  };

  const handleLogout = () => {
    setIsAdminAuthenticated(false);
    setView('student');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <header className="bg-blue-800 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setView('student')}>
            <div className="bg-white p-2 rounded-xl group-hover:scale-110 transition-transform shadow-md">
               <Stethoscope className="w-6 h-6 text-blue-800" />
            </div>
            <div>
                <h1 className="text-xl font-bold leading-none tracking-tight">ห้องพยาบาล PTC</h1>
                <p className="text-[10px] text-blue-200 uppercase tracking-widest mt-0.5">Pattaya Technical College</p>
            </div>
          </div>

          <nav className="flex items-center space-x-1 sm:space-x-2">
            <div className="flex bg-blue-900/50 p-1 rounded-xl">
              <button onClick={() => setView('student')} className={`flex items-center px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${view === 'student' ? 'bg-blue-600 text-white shadow-sm' : 'text-blue-200 hover:text-white hover:bg-blue-800/50'}`}>
                <Users className="w-3.5 h-3.5 mr-1.5" />
                <span className="hidden xs:inline">แจ้งป่วย</span>
              </button>
              <button onClick={() => setView('student-history')} className={`flex items-center px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${view === 'student-history' ? 'bg-blue-600 text-white shadow-sm' : 'text-blue-200 hover:text-white hover:bg-blue-800/50'}`}>
                <History className="w-3.5 h-3.5 mr-1.5" />
                <span className="hidden xs:inline">เช็กสถานะ</span>
              </button>
              <button onClick={() => setView('statistics')} className={`flex items-center px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${view === 'statistics' ? 'bg-blue-600 text-white shadow-sm' : 'text-blue-200 hover:text-white hover:bg-blue-800/50'}`}>
                <BarChart2 className="w-3.5 h-3.5 mr-1.5" />
                <span className="hidden xs:inline">สถิติ</span>
              </button>
            </div>

            <div className="h-6 w-px bg-blue-700 mx-1"></div>
            
            {isAdminAuthenticated ? (
              <button onClick={() => setView('admin-dashboard')} className={`flex items-center px-4 py-2 rounded-xl text-xs font-black transition-all border-2 ${view === 'admin-dashboard' ? 'bg-amber-400 text-blue-900 border-amber-400 shadow-lg' : 'bg-transparent text-amber-400 border-amber-400/50 hover:bg-amber-400/10'}`}>
                <Layout className="w-4 h-4 mr-1.5" />
                <span>แผงควบคุม</span>
              </button>
            ) : (
              <button onClick={() => setView('admin-login')} className={`flex items-center px-4 py-2 rounded-xl text-xs font-black transition-all border-2 ${view === 'admin-login' ? 'bg-white text-blue-800 border-white shadow-lg' : 'bg-blue-700/50 text-white border-blue-600 hover:bg-blue-700'}`}>
                <Lock className="w-4 h-4 mr-1.5" />
                <span>เจ้าหน้าที่</span>
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 py-8 max-w-7xl">
        {view === 'student' && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 h-full">
                <div className="bg-gradient-to-r from-blue-700 to-blue-600 p-6 text-white relative">
                  <div className="relative z-10">
                    <h2 className="text-2xl font-black">แจ้งใช้ห้องพยาบาล</h2>
                    <p className="text-blue-100 text-sm mt-1">กรุณากรอกข้อมูลเพื่อความรวดเร็วในการรักษา</p>
                  </div>
                  <Stethoscope className="absolute right-6 top-6 w-16 h-16 text-white/10" />
                </div>
                <div className="p-8">
                  <StudentForm onSubmit={handleAddRecord} />
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-4 space-y-6">
               <div className="bg-white rounded-2xl shadow-sm border-2 border-blue-50 p-6 text-center">
                  <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 shadow-inner">
                     <Users className="w-10 h-10" />
                  </div>
                  <h3 className="font-black text-slate-800 text-lg uppercase leading-tight">{nurse.name}</h3>
                  <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest mt-1 mb-6">เจ้าหน้าที่ห้องพยาบาล</p>
                  
                  <a href={`tel:${nurse.phone}`} className="flex items-center justify-center space-x-3 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-2xl transition-all shadow-xl shadow-blue-100 font-black active:scale-95">
                     <PhoneCall className="w-5 h-5" />
                     <span>โทรติดต่อ: {nurse.phone}</span>
                  </a>
               </div>

               <div className="bg-indigo-900 rounded-2xl p-6 text-white relative overflow-hidden shadow-2xl">
                  <div className="relative z-10">
                     <h4 className="font-black uppercase tracking-widest text-xs text-indigo-300 mb-2">Notice</h4>
                     <p className="text-sm font-medium leading-relaxed">
                        หากมีอาการรุนแรง เช่น หายใจไม่ออก แน่นหน้าอก หรืออุบัติเหตุหนัก ให้รีบติดต่ออาจารย์ผู้สอนหรือเจ้าหน้าที่ทันที
                     </p>
                  </div>
                  <AlertTriangle className="absolute -right-2 -bottom-2 w-16 h-16 text-white/5" />
               </div>
            </div>
          </div>
        )}

        {view === 'student-history' && (
          <div className="max-w-3xl mx-auto">
            <StudentHistory records={records} />
          </div>
        )}

        {view === 'statistics' && (
          <div className="max-w-5xl mx-auto">
            <StatisticsDashboard records={records} />
          </div>
        )}

        {view === 'admin-login' && !isAdminAuthenticated && (
          <div className="max-w-md mx-auto mt-12">
            <AdminLogin onLoginSuccess={handleLoginSuccess} />
          </div>
        )}

        {view === 'admin-dashboard' && isAdminAuthenticated && (
          <AdminDashboard 
            records={records} 
            onUpdateRecord={handleUpdateRecord} 
            onLogout={handleLogout}
            onImportRecords={() => {}} 
            nurse={nurse}
            onUpdateNurse={handleUpdateNurse}
          />
        )}
      </main>

      <footer className="bg-white border-t py-8 text-center mt-auto">
        <div className="flex flex-col items-center justify-center space-y-2">
          <div className="flex items-center space-x-2 text-gray-400">
            <span className="h-px w-8 bg-gray-200"></span>
            <p className="text-xs font-bold uppercase tracking-widest">Pattaya Technical College</p>
            <span className="h-px w-8 bg-gray-200"></span>
          </div>
          <p className="text-[10px] text-gray-500 font-medium">
            &copy; {new Date().getFullYear()} ระบบห้องพยาบาลดิจิทัล (Sync System V2)
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
