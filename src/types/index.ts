export type EnrolleeStatus = 'pending' | 'approved' | 'waitlist' | 'rejected';

export interface Enrollee {
  id: string;
  childName: string;
  age: number;
  parentName: string;
  phone: string;
  status: EnrolleeStatus;
  waitlistRank?: number;
  rejectReason?: string;
  registeredAt: string;
  note?: string;
}

export interface AgeRule {
  minAge: number;
  maxAge: number;
  maxCapacity: number;
}

export interface Material {
  id: string;
  name: string;
  unitPrice: number;
  stock: number;
  allocatedPerPerson: number;
}

export interface NotificationTemplates {
  approved: string;
  waitlist: string;
  rejected: string;
}

export interface ActivityTemplate {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  ageRule: AgeRule;
  materials: Material[];
  notifications: NotificationTemplates;
}

export interface Draft {
  currentStep: number;
  enrollees: Enrollee[];
  ageRule: AgeRule;
  materials: Material[];
  notifications: NotificationTemplates;
  savedAt: string;
}

export type NotificationType = 'approved' | 'waitlist' | 'rejected';

export interface MaterialDemand {
  materialId: string;
  needed: number;
  shortage: number;
}
