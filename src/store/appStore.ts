import { create } from 'zustand';
import type {
  Enrollee,
  AgeRule,
  Material,
  NotificationTemplates,
  ActivityTemplate,
  EnrolleeStatus,
  MaterialDemand,
  NotificationType,
  Draft,
} from '@/types';
import {
  mockEnrollees,
  mockMaterials,
  defaultNotifications,
  defaultAgeRule,
  defaultActivityTemplates,
} from '@/data/mockData';

const DRAFT_KEY = 'craft_class_draft';
const TEMPLATES_KEY = 'craft_class_templates';

interface AppState {
  currentStep: number;
  enrollees: Enrollee[];
  ageRule: AgeRule;
  materials: Material[];
  notifications: NotificationTemplates;
  templates: ActivityTemplate[];
  lastSavedAt: string | null;

  getApprovedEnrollees: () => Enrollee[];
  getWaitlistedEnrollees: () => Enrollee[];
  getRejectedEnrollees: () => Enrollee[];
  getAgeDistribution: () => { label: string; count: number }[];
  getMaterialDemand: () => MaterialDemand[];
  getTotalCost: () => number;
  getShortageMaterials: () => MaterialDemand[];
  getPersonalizedSms: (enrolleeId: string, type: NotificationType) => string;
  getStatistics: () => {
    total: number;
    approved: number;
    waitlist: number;
    rejected: number;
    approveRate: number;
    totalCost: number;
    shortageCount: number;
  };

  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  importMockData: () => void;
  clearEnrollees: () => void;
  addEnrollee: (enrollee: Omit<Enrollee, 'id' | 'status' | 'registeredAt'>) => void;
  removeEnrollee: (id: string) => void;
  updateAgeRule: (rule: Partial<AgeRule>) => void;
  recalculateStatuses: () => void;
  setEnrolleeStatus: (id: string, status: EnrolleeStatus, reason?: string) => void;
  batchSetStatus: (ids: string[], status: EnrolleeStatus) => void;
  updateMaterial: (id: string, updates: Partial<Material>) => void;
  addMaterial: (material: Omit<Material, 'id'>) => void;
  removeMaterial: (id: string) => void;
  updateNotification: (type: keyof NotificationTemplates, content: string) => void;
  resetNotifications: () => void;
  saveDraft: () => void;
  loadDraft: () => boolean;
  hasDraft: () => boolean;
  clearDraft: () => void;
  saveAsTemplate: (name: string, description: string) => void;
  applyTemplate: (id: string) => void;
  deleteTemplate: (id: string) => void;
  resetAll: () => void;
}

const interpolateSms = (
  template: string,
  enrollee: Enrollee,
  ageRule: AgeRule,
  rank?: number,
): string => {
  return template
    .replace(/\{childName\}/g, enrollee.childName)
    .replace(/\{parentName\}/g, enrollee.parentName)
    .replace(/\{phone\}/g, enrollee.phone)
    .replace(/\{age\}/g, String(enrollee.age))
    .replace(/\{minAge\}/g, String(ageRule.minAge))
    .replace(/\{maxAge\}/g, String(ageRule.maxAge))
    .replace(/\{maxCapacity\}/g, String(ageRule.maxCapacity))
    .replace(/\{waitlistRank\}/g, String(rank ?? enrollee.waitlistRank ?? '-'));
};

export const useAppStore = create<AppState>((set, get) => ({
  currentStep: 1,
  enrollees: [],
  ageRule: { ...defaultAgeRule },
  materials: mockMaterials.map((m) => ({ ...m })),
  notifications: { ...defaultNotifications },
  templates: defaultActivityTemplates.map((t) => ({ ...t })),
  lastSavedAt: null,

  getApprovedEnrollees: () => {
    const { enrollees } = get();
    return enrollees.filter((e) => e.status === 'approved');
  },
  getWaitlistedEnrollees: () => {
    const { enrollees } = get();
    return enrollees
      .filter((e) => e.status === 'waitlist')
      .sort((a, b) => (a.waitlistRank ?? 999) - (b.waitlistRank ?? 999));
  },
  getRejectedEnrollees: () => {
    const { enrollees } = get();
    return enrollees.filter((e) => e.status === 'rejected');
  },
  getAgeDistribution: () => {
    const { enrollees } = get();
    const brackets = [
      { label: '0-3岁', min: 0, max: 3, count: 0 },
      { label: '4-6岁', min: 4, max: 6, count: 0 },
      { label: '7-9岁', min: 7, max: 9, count: 0 },
      { label: '10-12岁', min: 10, max: 12, count: 0 },
      { label: '12岁+', min: 13, max: 999, count: 0 },
    ];
    enrollees.forEach((e) => {
      const b = brackets.find((bb) => e.age >= bb.min && e.age <= bb.max);
      if (b) b.count++;
    });
    return brackets.map(({ label, count }) => ({ label, count }));
  },
  getMaterialDemand: () => {
    const { materials, getApprovedEnrollees } = get();
    const approvedCount = getApprovedEnrollees().length;
    return materials.map((m) => {
      const needed = approvedCount * m.allocatedPerPerson;
      return {
        materialId: m.id,
        needed,
        shortage: Math.max(0, needed - m.stock),
      };
    });
  },
  getTotalCost: () => {
    const { materials, getApprovedEnrollees } = get();
    const approvedCount = getApprovedEnrollees().length;
    return materials.reduce((sum, m) => sum + m.unitPrice * m.allocatedPerPerson * approvedCount, 0);
  },
  getShortageMaterials: () => {
    return get().getMaterialDemand().filter((d) => d.shortage > 0);
  },
  getPersonalizedSms: (enrolleeId, type) => {
    const { enrollees, notifications, ageRule, getWaitlistedEnrollees } = get();
    const enrollee = enrollees.find((e) => e.id === enrolleeId);
    if (!enrollee) return '';
    const template = notifications[type];
    let rank: number | undefined;
    if (type === 'waitlist') {
      rank = getWaitlistedEnrollees().findIndex((e) => e.id === enrolleeId) + 1;
    }
    return interpolateSms(template, enrollee, ageRule, rank);
  },
  getStatistics: () => {
    const { enrollees, getTotalCost, getShortageMaterials } = get();
    const total = enrollees.length;
    const approved = enrollees.filter((e) => e.status === 'approved').length;
    const waitlist = enrollees.filter((e) => e.status === 'waitlist').length;
    const rejected = enrollees.filter((e) => e.status === 'rejected').length;
    return {
      total,
      approved,
      waitlist,
      rejected,
      approveRate: total > 0 ? Math.round((approved / total) * 100) : 0,
      totalCost: getTotalCost(),
      shortageCount: getShortageMaterials().length,
    };
  },

  setStep: (step) => set({ currentStep: Math.max(1, Math.min(5, step)) }),
  nextStep: () => {
    const s = get().currentStep;
    if (s < 5) set({ currentStep: s + 1 });
  },
  prevStep: () => {
    const s = get().currentStep;
    if (s > 1) set({ currentStep: s - 1 });
  },
  importMockData: () => {
    set({
      enrollees: mockEnrollees.map((e) => ({ ...e })),
    });
    get().recalculateStatuses();
  },
  clearEnrollees: () => set({ enrollees: [] }),
  addEnrollee: (data) => {
    const newE: Enrollee = {
      ...data,
      id: 'e_' + Date.now().toString(36),
      status: 'pending',
      registeredAt: new Date().toLocaleString('zh-CN', { hour12: false }).slice(0, 16).replace('/', '-').replace('/', '-'),
    };
    set((state) => ({ enrollees: [...state.enrollees, newE] }));
    get().recalculateStatuses();
  },
  removeEnrollee: (id) => {
    set((state) => ({ enrollees: state.enrollees.filter((e) => e.id !== id) }));
    get().recalculateStatuses();
  },
  updateAgeRule: (rule) => {
    set((state) => ({ ageRule: { ...state.ageRule, ...rule } }));
    get().recalculateStatuses();
  },
  recalculateStatuses: () => {
    const { enrollees, ageRule } = get();
    if (enrollees.length === 0) return;

    const ageQualified = enrollees.filter(
      (e) => e.age >= ageRule.minAge && e.age <= ageRule.maxAge,
    );
    const ageDisqualified = enrollees.filter(
      (e) => e.age < ageRule.minAge || e.age > ageRule.maxAge,
    );

    const byTime = [...ageQualified].sort((a, b) =>
      a.registeredAt.localeCompare(b.registeredAt),
    );

    const approved = byTime.slice(0, ageRule.maxCapacity);
    const waitlisted = byTime.slice(ageRule.maxCapacity);

    const updated: Map<string, Enrollee> = new Map();

    approved.forEach((e) => {
      updated.set(e.id, { ...e, status: 'approved', waitlistRank: undefined });
    });
    waitlisted.forEach((e, idx) => {
      updated.set(e.id, { ...e, status: 'waitlist', waitlistRank: idx + 1 });
    });
    ageDisqualified.forEach((e) => {
      updated.set(e.id, {
        ...e,
        status: 'rejected',
        rejectReason: e.rejectReason ?? '年龄不符合要求',
        waitlistRank: undefined,
      });
    });

    const finalList = enrollees.map((e) => updated.get(e.id) ?? e);
    set({ enrollees: finalList });
  },
  setEnrolleeStatus: (id, status, reason) => {
    set((state) => {
      const list = state.enrollees.map((e) => {
        if (e.id !== id) return e;
        return { ...e, status, rejectReason: reason ?? e.rejectReason };
      });
      if (status === 'approved' || status === 'waitlist') {
        const approved = list.filter((e) => e.status === 'approved');
        if (approved.length > state.ageRule.maxCapacity && status === 'approved') {
          // Don't enforce here, let manual override work
        }
      }
      const waitlisted = list
        .filter((e) => e.status === 'waitlist')
        .sort((a, b) => a.registeredAt.localeCompare(b.registeredAt));
      waitlisted.forEach((e, idx) => {
        const found = list.find((l) => l.id === e.id);
        if (found) found.waitlistRank = idx + 1;
      });
      return { enrollees: list };
    });
  },
  batchSetStatus: (ids, status) => {
    ids.forEach((id) => get().setEnrolleeStatus(id, status));
  },
  updateMaterial: (id, updates) =>
    set((state) => ({
      materials: state.materials.map((m) => (m.id === id ? { ...m, ...updates } : m)),
    })),
  addMaterial: (data) => {
    const newM: Material = { ...data, id: 'm_' + Date.now().toString(36) };
    set((state) => ({ materials: [...state.materials, newM] }));
  },
  removeMaterial: (id) =>
    set((state) => ({ materials: state.materials.filter((m) => m.id !== id) })),
  updateNotification: (type, content) =>
    set((state) => ({
      notifications: { ...state.notifications, [type]: content },
    })),
  resetNotifications: () => set({ notifications: { ...defaultNotifications } }),

  saveDraft: () => {
    const { currentStep, enrollees, ageRule, materials, notifications } = get();
    const draft: Draft = {
      currentStep,
      enrollees,
      ageRule,
      materials,
      notifications,
      savedAt: new Date().toLocaleString('zh-CN', { hour12: false }),
    };
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
      set({ lastSavedAt: draft.savedAt });
    } catch {
      // ignore
    }
  },
  loadDraft: () => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return false;
      const draft: Draft = JSON.parse(raw);
      set({
        currentStep: draft.currentStep,
        enrollees: draft.enrollees,
        ageRule: draft.ageRule,
        materials: draft.materials,
        notifications: draft.notifications,
        lastSavedAt: draft.savedAt,
      });
      return true;
    } catch {
      return false;
    }
  },
  hasDraft: () => {
    try {
      return !!localStorage.getItem(DRAFT_KEY);
    } catch {
      return false;
    }
  },
  clearDraft: () => {
    try {
      localStorage.removeItem(DRAFT_KEY);
      set({ lastSavedAt: null });
    } catch {
      // ignore
    }
  },
  saveAsTemplate: (name, description) => {
    const { ageRule, materials, notifications, templates } = get();
    const newTpl: ActivityTemplate = {
      id: 'tpl_' + Date.now().toString(36),
      name,
      description,
      createdAt: new Date().toLocaleString('zh-CN', { hour12: false }).slice(0, 16),
      ageRule: { ...ageRule },
      materials: materials.map((m) => ({ ...m })),
      notifications: { ...notifications },
    };
    const list = [...templates, newTpl];
    set({ templates: list });
    try {
      localStorage.setItem(TEMPLATES_KEY, JSON.stringify(list));
    } catch {
      // ignore
    }
  },
  applyTemplate: (id) => {
    const tpl = get().templates.find((t) => t.id === id);
    if (!tpl) return;
    set({
      ageRule: { ...tpl.ageRule },
      materials: tpl.materials.map((m) => ({ ...m })),
      notifications: { ...tpl.notifications },
    });
    if (get().enrollees.length > 0) {
      get().recalculateStatuses();
    }
  },
  deleteTemplate: (id) => {
    set((state) => {
      const list = state.templates.filter((t) => t.id !== id);
      try {
        localStorage.setItem(TEMPLATES_KEY, JSON.stringify(list));
      } catch {
        // ignore
      }
      return { templates: list };
    });
  },
  resetAll: () => {
    set({
      currentStep: 1,
      enrollees: [],
      ageRule: { ...defaultAgeRule },
      materials: mockMaterials.map((m) => ({ ...m })),
      notifications: { ...defaultNotifications },
      lastSavedAt: null,
    });
    get().clearDraft();
  },
}));
