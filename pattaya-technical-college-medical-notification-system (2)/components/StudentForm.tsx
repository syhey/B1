
import React, { useState } from 'react';
import { DEPARTMENTS, GRADES } from '../constants';
import { analyzeSymptoms } from '../geminiService';
import { StudentRecord, TreatmentStatus, Severity } from '../types';
import { Loader2, CheckCircle, AlertCircle, X } from 'lucide-react';

interface StudentFormProps {
  onSubmit: (record: StudentRecord) => void;
}

const StudentForm: React.FC<StudentFormProps> = ({ onSubmit }) => {
  const [loading, setLoading] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    grade: GRADES[0],
    room: '',
    department: DEPARTMENTS[0],
    studentId: '',
    symptoms: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // จำกัดการพิมพ์รหัสนักศึกษาให้เป็นตัวเลขเท่านั้นและไม่เกิน 11 หลัก
    if (name === 'studentId') {
      const numericValue = value.replace(/\D/g, '').slice(0, 11);
      setFormData(prev => ({ ...prev, [name]: numericValue }));
      return;
    }

    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const analysis = await analyzeSymptoms(formData.symptoms);
      
      const newRecord: StudentRecord = {
        id: crypto.randomUUID(),
        ...formData,
        severity: analysis.severity,
        severityReason: analysis.reason,
        status: TreatmentStatus.RESTING,
        treatmentNotes: '',
        createdAt: Date.now()
      };

      onSubmit(newRecord);
      setShowSuccessModal(true);
      
      // Clear form
      setFormData({
        fullName: '',
        grade: GRADES[0],
        room: '',
        department: DEPARTMENTS[0],
        studentId: '',
        symptoms: ''
      });

    } catch (error) {
      console.error("Submission error:", error);
      alert("เกิดข้อผิดพลาดในการส่งข้อมูล กรุณาลองใหม่");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">ชื่อ-นามสกุล</label>
            <input
              required
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder=""
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">รหัสประจำตัว (11 หลัก)</label>
            <input
              required
              type="text"
              name="studentId"
              inputMode="numeric"
              value={formData.studentId}
              onChange={handleChange}
              maxLength={11}
              placeholder=""
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">ชั้นปี</label>
            <select
              name="grade"
              value={formData.grade}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white"
            >
              {GRADES.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">ห้อง</label>
            <input
              required
              type="text"
              name="room"
              value={formData.room}
              onChange={handleChange}
              placeholder=""
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>
          <div className="md:col-span-1">
            <label className="block text-sm font-semibold text-gray-700 mb-1">แผนกวิชา</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white"
            >
              {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">อาการป่วย/เหตุผล</label>
          <textarea
            required
            name="symptoms"
            value={formData.symptoms}
            onChange={handleChange}
            rows={4}
            placeholder=""
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none resize-none"
          />
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
          <p className="text-sm text-blue-700">
            ระบบจะใช้ AI วิเคราะห์ความรุนแรงเบื้องต้น เพื่อให้เจ้าหน้าที่จัดลำดับการดูแลได้อย่างรวดเร็ว
          </p>
        </div>

        <button
          disabled={loading}
          type="submit"
          className="w-full bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 mr-3 animate-spin" />
              กำลังวิเคราะห์อาการด้วย AI...
            </>
          ) : (
            'ส่งข้อมูลแจ้งป่วย'
          )}
        </button>
      </form>

      {/* Success Popup Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in duration-300">
            <div className="p-8 text-center">
              <div className="mb-4 inline-flex items-center justify-center w-20 h-20 bg-green-100 text-green-600 rounded-full animate-bounce">
                <CheckCircle className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">แจ้งป่วยสำเร็จ!</h3>
              <p className="text-gray-600 mb-8">
                ข้อมูลของคุณถูกส่งไปยังเจ้าหน้าที่เรียบร้อยแล้ว กรุณาเข้าพบเจ้าหน้าที่ห้องพยาบาล
              </p>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
              >
                ตกลง
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StudentForm;
