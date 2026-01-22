
import React, { useState } from 'react';
import { StudentRecord } from '../types';
import { SEVERITY_CONFIG, STATUS_CONFIG } from '../constants';
import { Search, Calendar, Clock, MapPin, Activity, ClipboardList, Info, History } from 'lucide-react';

interface StudentHistoryProps {
  records: StudentRecord[];
}

const StudentHistory: React.FC<StudentHistoryProps> = ({ records }) => {
  const [studentId, setStudentId] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const myRecords = records.filter(r => r.studentId === studentId && studentId !== '');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="bg-gradient-to-r from-indigo-700 to-indigo-600 p-6 text-white relative">
          <div className="relative z-10">
            <h2 className="text-2xl font-black flex items-center">
              <History className="w-7 h-7 mr-3" />
              เช็กสถานะการรักษา
            </h2>
            <p className="text-indigo-100 text-sm mt-1">กรอกรหัสนักศึกษา 11 หลักเพื่อติดตามอาการ</p>
          </div>
          <History className="absolute right-6 top-6 w-16 h-16 text-white/10" />
        </div>
        
        <div className="p-8">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                required
                type="text"
                maxLength={11}
                value={studentId}
                onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, '');
                    setStudentId(val);
                    setHasSearched(false);
                }}
                placeholder="กรอกรหัสประจำตัวนักศึกษา..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-100 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5 outline-none transition-all font-bold"
              />
            </div>
            <button
              type="submit"
              className="bg-indigo-600 text-white font-black py-4 px-10 rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95"
            >
              ค้นหาประวัติ
            </button>
          </form>
        </div>
      </div>

      {hasSearched && (
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h3 className="text-sm font-black text-gray-500 uppercase tracking-widest flex items-center">
              <ClipboardList className="w-4 h-4 mr-2 text-indigo-600" />
              รายการประวัติ ({myRecords.length})
            </h3>
          </div>
          
          {myRecords.length === 0 ? (
            <div className="bg-white rounded-[2rem] p-16 text-center border-2 border-dashed border-gray-100 shadow-sm">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Info className="w-10 h-10 text-slate-300" />
              </div>
              <p className="text-gray-400 font-black italic">ไม่พบข้อมูลในระบบ</p>
              <p className="text-[10px] text-gray-300 uppercase tracking-widest mt-2">โปรดตรวจสอบรหัสประจำตัวให้ถูกต้อง</p>
            </div>
          ) : (
            myRecords.map(record => (
              <div key={record.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group">
                <div className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center font-black">
                        {new Date(record.createdAt).getDate()}
                      </div>
                      <div>
                        <h4 className="text-lg font-black text-gray-800 leading-none">{record.fullName}</h4>
                        <div className="flex items-center text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-widest">
                          <Clock className="w-3 h-3 mr-1" />
                          {new Date(record.createdAt).toLocaleTimeString('th-TH')} น.
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-tighter border-2 ${SEVERITY_CONFIG[record.severity].color}`}>
                        {SEVERITY_CONFIG[record.severity].label}
                      </span>
                      <span className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-tighter border-2 ${STATUS_CONFIG[record.status].color}`}>
                        {STATUS_CONFIG[record.status].label}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
                      <h5 className="text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest flex items-center">
                        <Activity className="w-3 h-3 mr-1" />
                        อาการแจ้งป่วย
                      </h5>
                      <p className="text-sm font-bold text-slate-700 leading-relaxed">{record.symptoms}</p>
                    </div>
                    
                    <div className="bg-blue-50/30 p-5 rounded-2xl border border-blue-100">
                      <h5 className="text-[9px] font-black text-blue-400 uppercase mb-2 tracking-widest flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        บันทึกการรักษา
                      </h5>
                      <p className="text-sm font-bold text-blue-900 leading-relaxed italic">
                        {record.treatmentNotes || 'รอเจ้าหน้าที่บันทึกข้อมูล...'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default StudentHistory;
