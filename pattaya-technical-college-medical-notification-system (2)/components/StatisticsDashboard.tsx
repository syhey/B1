
import React from 'react';
import { StudentRecord, Severity, TreatmentStatus } from '../types';
import { SEVERITY_CONFIG, STATUS_CONFIG } from '../constants';
import { BarChart3, Users, Activity, HeartPulse, AlertTriangle } from 'lucide-react';

interface StatisticsDashboardProps {
  records: StudentRecord[];
}

const StatisticsDashboard: React.FC<StatisticsDashboardProps> = ({ records }) => {
  const total = records.length;
  
  const severityCounts = {
    [Severity.MILD]: records.filter(r => r.severity === Severity.MILD).length,
    [Severity.MODERATE]: records.filter(r => r.severity === Severity.MODERATE).length,
    [Severity.EMERGENCY]: records.filter(r => r.severity === Severity.EMERGENCY).length,
  };

  const statusCounts = {
    [TreatmentStatus.RESTING]: records.filter(r => r.status === TreatmentStatus.RESTING).length,
    [TreatmentStatus.RETURNED]: records.filter(r => r.status === TreatmentStatus.RETURNED).length,
    [TreatmentStatus.HOME]: records.filter(r => r.status === TreatmentStatus.HOME).length,
    [TreatmentStatus.HOSPITAL]: records.filter(r => r.status === TreatmentStatus.HOSPITAL).length,
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-gray-800 tracking-tight uppercase">สรุปสถิติการใช้งาน</h2>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">ข้อมูลแบบ Real-time ของห้องพยาบาล</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 rounded-2xl text-white shadow-lg shadow-blue-100 relative overflow-hidden group">
            <Users className="absolute -right-4 -bottom-4 w-24 h-24 text-white/10 group-hover:scale-110 transition-transform" />
            <p className="text-blue-100 text-xs font-black uppercase tracking-widest mb-1">Total Cases</p>
            <p className="text-4xl font-black">{total}</p>
            <p className="text-[10px] text-blue-200 mt-2 font-bold">จำนวนผู้เข้ารับบริการทั้งหมด</p>
          </div>

          <div className="bg-white border-2 border-red-50 p-6 rounded-2xl shadow-sm relative overflow-hidden group">
             <div className="flex justify-between items-start mb-4">
               <div className="p-2 bg-red-50 text-red-600 rounded-lg"><AlertTriangle className="w-5 h-5" /></div>
               <span className="text-2xl font-black text-red-600">{severityCounts[Severity.EMERGENCY]}</span>
             </div>
             <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">เคสฉุกเฉิน</p>
             <div className="w-full bg-gray-100 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-red-500 h-full transition-all duration-1000" style={{ width: `${total ? (severityCounts[Severity.EMERGENCY] / total) * 100 : 0}%` }}></div>
             </div>
          </div>

          <div className="bg-white border-2 border-orange-50 p-6 rounded-2xl shadow-sm relative overflow-hidden group">
             <div className="flex justify-between items-start mb-4">
               <div className="p-2 bg-orange-50 text-orange-600 rounded-lg"><Activity className="w-5 h-5" /></div>
               <span className="text-2xl font-black text-orange-600">{severityCounts[Severity.MODERATE]}</span>
             </div>
             <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">เคสปานกลาง</p>
             <div className="w-full bg-gray-100 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-orange-500 h-full transition-all duration-1000" style={{ width: `${total ? (severityCounts[Severity.MODERATE] / total) * 100 : 0}%` }}></div>
             </div>
          </div>

          <div className="bg-white border-2 border-green-50 p-6 rounded-2xl shadow-sm relative overflow-hidden group">
             <div className="flex justify-between items-start mb-4">
               <div className="p-2 bg-green-50 text-green-600 rounded-lg"><HeartPulse className="w-5 h-5" /></div>
               <span className="text-2xl font-black text-green-600">{severityCounts[Severity.MILD]}</span>
             </div>
             <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">เคสทั่วไป</p>
             <div className="w-full bg-gray-100 h-1.5 rounded-full mt-3 overflow-hidden">
                <div className="bg-green-500 h-full transition-all duration-1000" style={{ width: `${total ? (severityCounts[Severity.MILD] / total) * 100 : 0}%` }}></div>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-sm font-black text-gray-700 uppercase mb-6 flex items-center">
            <div className="w-1.5 h-4 bg-blue-600 rounded-full mr-2"></div>
            สถานะการดูแลปัจจุบัน
          </h3>
          <div className="space-y-4">
            {Object.entries(statusCounts).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full mr-3 ${STATUS_CONFIG[status as TreatmentStatus].dot}`}></div>
                  <span className="text-sm font-bold text-gray-600">{STATUS_CONFIG[status as TreatmentStatus].label}</span>
                </div>
                <span className="text-lg font-black text-slate-800">{count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="p-5 bg-indigo-50 text-indigo-600 rounded-3xl mb-4">
             <Users className="w-10 h-10" />
          </div>
          <h3 className="text-lg font-black text-gray-800 mb-2 italic">พร้อมดูแลนักเรียนทุกคน</h3>
          <p className="text-xs text-gray-400 leading-relaxed font-medium">
            ระบบจัดเก็บข้อมูลและวิเคราะห์เพื่อยกระดับ<br/>
            การดูแลสุขภาพของนักศึกษาเทคนิคพัทยา
          </p>
        </div>
      </div>
    </div>
  );
};

export default StatisticsDashboard;
