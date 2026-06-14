## 1. 架构设计

```mermaid
flowchart TD
    A["UI Layer (React Components)"] --> B["State Layer (Zustand Store)"]
    B --> C["Derived Logic (Selectors)"]
    C --> D["Persistent Layer (localStorage)"]
    B --> E["Mock Data Module"]
```

- **UI层**：Step组件 + ProgressBar + 各步骤页面组件
- **状态层**：Zustand单一数据源，集中管理报名数据、规则、材料、通知
- **派生层**：通过选择器计算资格结果、材料需求、通知内容
- **持久层**：localStorage保存草稿和模板

## 2. 技术描述

- 前端：React@18 + TypeScript + Vite
- 样式：TailwindCSS@3
- 状态管理：Zustand
- 图标：Lucide React
- 初始化工具：vite-init
- 后端：无（纯前端，mock数据）
- 数据持久化：localStorage

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| / | 首页，直接进入向导 |
| /step/1 | 导入报名 |
| /step/2 | 校验资格 |
| /step/3 | 分配材料 |
| /step/4 | 发送通知 |
| /step/5 | 归档复盘 |

（或采用单页面状态切换，基于当前step状态渲染对应组件，更利于状态保持）

## 4. 数据模型

### 4.1 核心类型定义

```typescript
// 报名者
interface Enrollee {
  id: string;
  childName: string;
  age: number;
  parentName: string;
  phone: string;
  status: 'pending' | 'approved' | 'waitlist' | 'rejected';
  waitlistRank?: number;
  rejectReason?: string;
  registeredAt: string;
  note?: string;
}

// 年龄规则
interface AgeRule {
  minAge: number;
  maxAge: number;
  maxCapacity: number;
}

// 材料包
interface Material {
  id: string;
  name: string;
  unitPrice: number;
  stock: number;
  allocatedPerPerson: number;
}

// 通知模板
interface NotificationTemplates {
  approved: string;
  waitlist: string;
  rejected: string;
}

// 活动模板
interface ActivityTemplate {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  ageRule: AgeRule;
  materials: Material[];
  notifications: NotificationTemplates;
}

// 草稿
interface Draft {
  currentStep: number;
  enrollees: Enrollee[];
  ageRule: AgeRule;
  materials: Material[];
  notifications: NotificationTemplates;
  savedAt: string;
}

// 全局Store
interface AppState {
  currentStep: number;
  enrollees: Enrollee[];
  ageRule: AgeRule;
  materials: Material[];
  notifications: NotificationTemplates;
  templates: ActivityTemplate[];
  // 选择器派生
  getApprovedEnrollees: () => Enrollee[];
  getWaitlistedEnrollees: () => Enrollee[];
  getRejectedEnrollees: () => Enrollee[];
  getMaterialDemand: () => { materialId: string; needed: number; shortage: number }[];
  getTotalCost: () => number;
  getPersonalizedSms: (enrolleeId: string, type: 'approved' | 'waitlist' | 'rejected') => string;
  // 操作
  setStep: (step: number) => void;
  importMockData: () => void;
  clearEnrollees: () => void;
  updateAgeRule: (rule: Partial<AgeRule>) => void;
  recalculateStatuses: () => void;
  setEnrolleeStatus: (id: string, status: Enrollee['status']) => void;
  updateMaterial: (id: string, updates: Partial<Material>) => void;
  addMaterial: (material: Material) => void;
  removeMaterial: (id: string) => void;
  updateNotification: (type: keyof NotificationTemplates, content: string) => void;
  saveDraft: () => void;
  loadDraft: () => boolean;
  saveAsTemplate: (name: string, description: string) => void;
  applyTemplate: (id: string) => void;
}
```

### 4.2 Mock数据

- 20条报名数据，覆盖2-12岁不同年龄段
- 5种常见手作材料包（黏土、水彩、折纸、木工、陶艺）
- 3套默认通知模板
