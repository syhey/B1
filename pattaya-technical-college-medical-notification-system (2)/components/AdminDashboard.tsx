
import React, { useState } from 'react';
import { StudentRecord, TreatmentStatus, NurseInfo } from '../types';
import { STATUS_CONFIG } from '../constants';
import { 
  Search, 
  Calendar, 
  Clock, 
  Edit3, 
  CheckCircle2,
  X,
  Activity,
  Check,
  UserCog,
  Save
} from 'lucide-react';

interface AdminDashboardProps {
  records: StudentRecord[];
  onUpdateRecord: (record: StudentRecord) => void;
  onLogout: () => void;
  onImportRecords: (records: StudentRecord[]) => void;
  nurse: NurseInfo;
  onUpdateNurse: (nurse: NurseInfo) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ records, onUpdateRecord, nurse, onUpdateNurse }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [editingRecord, setEditingRecord] = useState<StudentRecord | null>(null);
  const [isEditingNurse, setIsEditingNurse] = useState(false);
  const [nurseForm, setNurseForm] = useState<NurseInfo>(nurse);

  const filteredRecords = records.filter(record => {
    const matchesSearch = 
      record.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.studentId.includes(searchTerm);
    const matchesFilter = filterStatus === 'ALL' || record.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleUpdateStatus = (record: StudentRecord, status: TreatmentStatus) => {
    onUpdateRecord({ ...record, status });
  };

  const handleSaveNotes = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingRecord) {
      onUpdateRecord(editingRecord);
      setEditingRecord(null);
    }
  };

  const handleSaveNurse = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateNurse(nurseForm);
    setIsEditingNurse(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Dashboard Header */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
          <div>
            <h2 className="text-2xl font-black text-gray-800 italic tracking-tight">MANAGEMENT DASHBOARD</h2>
            <div className="flex items-center mt-1">
              <div className="flex h-2 w-2 rounded-full bg-green-500 mr-2 animate-pulse"></div>
              <p className="text-[10px] font-black text-green-600 uppercase tracking-[0.2em]">Live Sync Optimized</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-blue-50 px-4 py-3 rounded-2xl border border-blue-100 flex items-center space-x-4">
               <div className="text-left">
                  <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest leading-none mb-1">Nurse Duty</p>
                  <p className="text-xs font-bold text-blue-900 leading-none">{nurse.name} ({nurse.phone})</p>
               </div>
               <button 
                  onClick={() => setIsEditingNurse(true)}
                  className="p-2 bg-white text-blue-600 rounded-xl shadow-sm hover:scale-110 transition-transform"
               >
                  <UserCog className="w-4 h-4" />
               </button>
            </div>
            <div className="bg-slate-100 px-4 py-3 rounded-2xl border border-slate-200">
              <p className="text-xs text-slate-700 font-black">TOTAL: {records.length} เคส</p>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t border-gray-50">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
            <input 
              type="text"
              placeholder="ค้นหาด้วยชื่อ หรือ รหัสนักศึกษา..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-3.5 rounded-xl border border-gray-200 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 outline-none w-full text-sm font-bold transition-all"
            />
          </div>
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3.5 rounded-xl border border-gray-200 bg-white outline-none text-sm font-black text-gray-600 cursor-pointer hover:border-blue-300 transition-colors"
          >
            <option value="ALL">แสดงทุกสถานะ</option>
            <option value={TreatmentStatus.RESTING}>กำลังพักผ่อน</option>
            <option value={TreatmentStatus.RETURNED}>กลับห้องเรียน</option>
            <option value={TreatmentStatus.HOME}>กลับบ้าน</option>
            <option value={TreatmentStatus.HOSPITAL}>ส่งโรงพยาบาล</option>
          </select>
        </div>
      </div>

      {/* Records Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {filteredRecords.length === 0 ? (
          <div className="col-span-full py-24 text-center bg-white rounded-3xl border-2 border-dashed border-gray-100">
            <Activity className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 font-bold italic">ไม่พบรายการที่คุณต้องการค้นหา</p>
          </div>
        ) : (
          filteredRecords.map(record => (
            <div key={record.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all duration-300 overflow-hidden group">
              <div className="p-5">
                <div className="flex justify-between items-start mb-5">
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-600 rounded-2xl flex items-center justify-center font-black text-xl shadow-inner group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white transition-all duration-500">
                      {record.fullName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-black text-gray-800 text-lg leading-none">{record.fullName}</h3>
                      <p className="text-[10px] text-gray-400 font-mono mt-1.5 tracking-wider">ID: {record.studentId}</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-tighter border-2 shadow-sm transition-all ${STATUS_CONFIG[record.status].color}`}>
                    {STATUS_CONFIG[record.status].label}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="flex items-center text-[11px] font-bold text-gray-500 bg-gray-50/80 p-2.5 rounded-xl border border-gray-100/50">
                    <Calendar className="w-4 h-4 mr-2 text-blue-500/50" />
                    {record.grade}/{record.room}
                  </div>
                  <div className="flex items-center text-[11px] font-bold text-gray-500 bg-gray-50/80 p-2.5 rounded-xl border border-gray-100/50">
                    <Clock className="w-4 h-4 mr-2 text-blue-500/50" />
                    {new Date(record.createdAt).toLocaleTimeString('th-TH')} น.
                  </div>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl mb-5 text-xs text-slate-600 border-l-4 border-blue-500/20">
                  <span className="font-black text-slate-400 block mb-1.5 uppercase text-[9px] tracking-[0.15em]">Symptom Analysis</span>
                  {record.symptoms}
                </div>

                <div className="flex gap-2 pt-4 border-t border-gray-50">
                  <button onClick={() => handleUpdateStatus(record, TreatmentStatus.RESTING)} className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all active:scale-95 ${record.status === TreatmentStatus.RESTING ? 'bg-orange-600 text-white shadow-lg shadow-orange-200' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>พักผ่อน</button>
                  <button onClick={() => handleUpdateStatus(record, TreatmentStatus.RETURNED)} className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all active:scale-95 ${record.status === TreatmentStatus.RETURNED ? 'bg-green-600 text-white shadow-lg shadow-green-200' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>กลับห้องเรียน</button>
                  <button onClick={() => handleUpdateStatus(record, TreatmentStatus.HOME)} className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all active:scale-95 ${record.status === TreatmentStatus.HOME ? 'bg-slate-600 text-white shadow-lg shadow-slate-200' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>กลับบ้าน</button>
                  <button onClick={() => handleUpdateStatus(record, TreatmentStatus.HOSPITAL)} className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all active:scale-95 ${record.status === TreatmentStatus.HOSPITAL ? 'bg-red-600 text-white shadow-lg shadow-red-200' : 'bg-gray-50 text-gray-400 hover:bg-gray-100'}`}>ส่ง รพ.</button>
                  <button onClick={() => setEditingRecord(record)} className={`p-3 rounded-xl transition-all shadow-sm flex items-center justify-center ${record.treatmentNotes ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`} title="บันทึกการรักษา">
                    {record.treatmentNotes ? <Check className="w-5 h-5" /> : <Edit3 className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Nurse Info Modal */}
      {isEditingNurse && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
           <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in duration-300 border-8 border-white">
              <div className="p-8 border-b border-gray-50 bg-blue-50/50">
                 <h3 className="text-xl font-black text-blue-800 italic uppercase">แก้ไขข้อมูลเจ้าหน้าที่</h3>
                 <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest mt-0.5">ข้อมูลนี้จะปรากฏให้ผู้ป่วยเห็น</p>
              </div>
              <form onSubmit={handleSaveNurse} className="p-8 space-y-6">
                 <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">ชื่อ-นามสกุล เจ้าหน้าที่</label>
                    <input 
                       required
                       type="text"
                       value={nurseForm.name}
                       onChange={(e) => setNurseForm({...nurseForm, name: e.target.value})}
                       className="w-full px-5 py-4 rounded-2xl border-2 border-slate-50 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all font-bold"
                    />
                 </div>
                 <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">เบอร์ติดต่อ</label>
                    <input 
                       required
                       type="text"
                       value={nurseForm.phone}
                       onChange={(e) => setNurseForm({...nurseForm, phone: e.target.value})}
                       className="w-full px-5 py-4 rounded-2xl border-2 border-slate-50 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none transition-all font-bold"
                    />
                 </div>
                 <div className="flex gap-3">
                    <button type="button" onClick={() => setIsEditingNurse(false)} className="flex-1 py-4 font-black text-slate-400 bg-slate-50 rounded-2xl hover:bg-slate-100 transition-colors">ยกเลิก</button>
                    <button type="submit" className="flex-1 py-4 font-black text-white bg-blue-600 rounded-2xl hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all active:scale-95 flex items-center justify-center">
                       <Save className="w-4 h-4 mr-2" /> บันทึก
                    </button>
                 </div>
              </form>
           </div>
        </div>
      )}

      {/* Edit Notes Modal */}
      {editingRecord && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in duration-300 border-8 border-white">
            <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-slate-50/50">
              <div>
                <h3 className="text-xl font-black text-slate-800">TREATMENT NOTES</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">บันทึกข้อมูลและซิงค์อัตโนมัติ</p>
              </div>
              <button onClick={() => setEditingRecord(null)} className="p-3 hover:bg-white rounded-full transition-all shadow-sm"><X className="w-6 h-6 text-slate-400" /></button>
            </div>
            <form onSubmit={handleSaveNotes} className="p-8 space-y-6">
              <div className="space-y-2">
                <textarea
                  autoFocus
                  required
                  rows={6}
                  value={editingRecord.treatmentNotes}
                  onChange={(e) => setEditingRecord({ ...editingRecord, treatmentNotes: e.target.value })}
                  className="w-full px-6 py-6 rounded-3xl border-2 border-slate-100 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 outline-none text-sm font-medium resize-none transition-all shadow-inner bg-slate-50/30"
                  placeholder="ระบุการรักษา ยาที่จ่าย หรือหมายเหตุเพิ่มเติม..."
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-blue-700 text-white font-black py-5 rounded-[1.5rem] hover:bg-blue-800 shadow-2xl shadow-blue-200 flex items-center justify-center transition-all active:scale-[0.97] text-lg"
              >
                <CheckCircle2 className="w-6 h-6 mr-3" /> บันทึกข้อมูลลงชีททันที
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;