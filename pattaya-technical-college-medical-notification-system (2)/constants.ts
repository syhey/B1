
import { Severity, TreatmentStatus, NurseInfo } from './types';

/**
 * [ ตั้งค่า URL ของ Google Sheets ที่นี่ ]
 */
export const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbx0ARovxhcUB9SXU6u54ExSAVkWwwjzg-ySOEdbm9ancvHY82CHTYew2XvTerPWcH66/exec';

export const DEFAULT_NURSE: NurseInfo = {
  name: 'อาจารย์พยาบาล ประจำวิทยาลัย',
  phone: '038-123456'
};

export const DEPARTMENTS = [
  'การตลาด',
  'การท่องเที่ยว',
  'การบัญชี',
  'การโรงแรม',
  'ช่างกลโรงงาน',
  'ช่างเชื่อมโลหะ',
  'ช่างเทคนิคคอมพิวเตอร์',
  'ช่างไฟฟ้า',
  'ช่างยนต์',
  'ตัวถังและสีรถยนต์',
  'เทคโนโลยีธุรกิจดิจิทัล',
  'เมคคาทรอนิกส์และหุ่นยนต์',
  'โลจิสติกส์',
  'อาหารและโภชนาการ',
  'อิเล็กทรอนิกส์'
];

export const GRADES = ['ปวช.1', 'ปวช.2', 'ปวช.3', 'ปวส.1', 'ปวส.2'];

export const SEVERITY_CONFIG = {
  [Severity.MILD]: {
    label: 'เล็กน้อย',
    color: 'bg-green-100 text-green-800 border-green-200',
    dot: 'bg-green-500'
  },
  [Severity.MODERATE]: {
    label: 'ปานกลาง',
    color: 'bg-orange-100 text-orange-800 border-orange-200',
    dot: 'bg-orange-500'
  },
  [Severity.EMERGENCY]: {
    label: 'ฉุกเฉิน',
    color: 'bg-red-100 text-red-800 border-red-200',
    dot: 'bg-red-500'
  }
};

export const STATUS_CONFIG = {
  [TreatmentStatus.RESTING]: {
    label: 'กำลังพักผ่อน',
    color: 'bg-orange-100 text-orange-800 border-orange-200',
    dot: 'bg-orange-500'
  },
  [TreatmentStatus.RETURNED]: {
    label: 'กลับห้องเรียน',
    color: 'bg-green-100 text-green-800 border-green-200',
    dot: 'bg-green-500'
  },
  [TreatmentStatus.HOSPITAL]: {
    label: 'ส่งโรงพยาบาล',
    color: 'bg-red-100 text-red-800 border-red-200',
    dot: 'bg-red-500'
  },
  [TreatmentStatus.HOME]: {
    label: 'กลับบ้าน',
    color: 'bg-slate-100 text-slate-800 border-slate-200',
    dot: 'bg-slate-500'
  }
};