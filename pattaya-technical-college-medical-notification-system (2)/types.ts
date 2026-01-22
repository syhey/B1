
export enum Severity {
  MILD = 'MILD',
  MODERATE = 'MODERATE',
  EMERGENCY = 'EMERGENCY'
}

export enum TreatmentStatus {
  RESTING = 'RESTING',
  RETURNED = 'RETURNED',
  HOSPITAL = 'HOSPITAL',
  HOME = 'HOME'
}

export interface NurseInfo {
  name: string;
  phone: string;
}

export interface StudentRecord {
  id: string;
  fullName: string;
  grade: string;
  room: string;
  department: string;
  studentId: string;
  symptoms: string;
  severity: Severity;
  severityReason: string;
  status: TreatmentStatus;
  treatmentNotes: string;
  createdAt: number;
}

export interface SeverityAnalysis {
  severity: Severity;
  reason: string;
}