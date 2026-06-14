import type { Enrollee, Material, NotificationTemplates, AgeRule, ActivityTemplate } from '@/types';

export const mockEnrollees: Enrollee[] = [
  { id: 'e1', childName: '李小豆', age: 4, parentName: '李明', phone: '13800138001', status: 'pending', registeredAt: '2026-06-10 09:23' },
  { id: 'e2', childName: '王小花', age: 6, parentName: '王芳', phone: '13800138002', status: 'pending', registeredAt: '2026-06-10 10:15' },
  { id: 'e3', childName: '张小宝', age: 3, parentName: '张伟', phone: '13800138003', status: 'pending', registeredAt: '2026-06-10 11:02' },
  { id: 'e4', childName: '刘小乐', age: 8, parentName: '刘军', phone: '13800138004', status: 'pending', registeredAt: '2026-06-10 13:45' },
  { id: 'e5', childName: '陈小美', age: 5, parentName: '陈静', phone: '13800138005', status: 'pending', registeredAt: '2026-06-10 14:30' },
  { id: 'e6', childName: '杨小阳', age: 7, parentName: '杨帆', phone: '13800138006', status: 'pending', registeredAt: '2026-06-10 15:22' },
  { id: 'e7', childName: '赵小云', age: 2, parentName: '赵磊', phone: '13800138007', status: 'pending', registeredAt: '2026-06-10 16:11' },
  { id: 'e8', childName: '孙小杰', age: 9, parentName: '孙丽', phone: '13800138008', status: 'pending', registeredAt: '2026-06-11 09:08' },
  { id: 'e9', childName: '周小雨', age: 6, parentName: '周强', phone: '13800138009', status: 'pending', registeredAt: '2026-06-11 10:33' },
  { id: 'e10', childName: '吴小天', age: 4, parentName: '吴敏', phone: '13800138010', status: 'pending', registeredAt: '2026-06-11 11:19' },
  { id: 'e11', childName: '郑小星', age: 11, parentName: '郑浩', phone: '13800138011', status: 'pending', registeredAt: '2026-06-11 14:02' },
  { id: 'e12', childName: '钱小月', age: 5, parentName: '钱莉', phone: '13800138012', status: 'pending', registeredAt: '2026-06-11 14:48' },
  { id: 'e13', childName: '冯小峰', age: 3, parentName: '冯刚', phone: '13800138013', status: 'pending', registeredAt: '2026-06-11 15:35' },
  { id: 'e14', childName: '褚小琳', age: 10, parentName: '褚辉', phone: '13800138014', status: 'pending', registeredAt: '2026-06-11 16:20' },
  { id: 'e15', childName: '卫小晨', age: 7, parentName: '卫红', phone: '13800138015', status: 'pending', registeredAt: '2026-06-12 09:42' },
  { id: 'e16', childName: '蒋小雪', age: 12, parentName: '蒋斌', phone: '13800138016', status: 'pending', registeredAt: '2026-06-12 10:27' },
  { id: 'e17', childName: '沈小龙', age: 6, parentName: '沈燕', phone: '13800138017', status: 'pending', registeredAt: '2026-06-12 11:15' },
  { id: 'e18', childName: '韩小菲', age: 4, parentName: '韩涛', phone: '13800138018', status: 'pending', registeredAt: '2026-06-12 13:58' },
  { id: 'e19', childName: '朱小森', age: 8, parentName: '朱琳', phone: '13800138019', status: 'pending', registeredAt: '2026-06-12 14:36' },
  { id: 'e20', childName: '秦小禾', age: 5, parentName: '秦鹏', phone: '13800138020', status: 'pending', registeredAt: '2026-06-12 15:44' },
];

export const mockMaterials: Material[] = [
  { id: 'm1', name: '超轻黏土套装', unitPrice: 38, stock: 15, allocatedPerPerson: 1 },
  { id: 'm2', name: '儿童水彩颜料12色', unitPrice: 52, stock: 12, allocatedPerPerson: 1 },
  { id: 'm3', name: '手工彩纸大礼包', unitPrice: 18, stock: 25, allocatedPerPerson: 2 },
  { id: 'm4', name: '儿童安全木工套装', unitPrice: 89, stock: 8, allocatedPerPerson: 1 },
  { id: 'm5', name: '陶艺体验包', unitPrice: 68, stock: 10, allocatedPerPerson: 1 },
];

export const defaultNotifications: NotificationTemplates = {
  approved: '【小手造坊】尊敬的{parentName}家长，您好！您的孩子{childName}（{age}岁）已成功录取本周六"亲子手作课"。请于当天上午9:30前到达工作室，名额已为您保留。如有疑问请回复短信或致电 400-123-4567。',
  waitlist: '【小手造坊】尊敬的{parentName}家长，您好！当前报名已满，您的孩子{childName}已进入候补名单第{waitlistRank}顺位。如有名额释放我们将第一时间通知您。感谢您的关注与理解！退订回T。',
  rejected: '【小手造坊】尊敬的{parentName}家长，很抱歉通知您：{childName}暂不符合本次"亲子手作课"的报名要求（本次活动适合{minAge}-{maxAge}岁儿童）。期待下次活动与您相遇！退订回T。',
};

export const defaultAgeRule: AgeRule = {
  minAge: 4,
  maxAge: 9,
  maxCapacity: 12,
};

export const defaultActivityTemplates: ActivityTemplate[] = [
  {
    id: 'tpl_default_clay',
    name: '黏土基础班（周末）',
    description: '适合4-8岁儿童的超轻黏土入门课程，包含全套材料包',
    createdAt: '2026-05-20 14:30',
    ageRule: { minAge: 4, maxAge: 8, maxCapacity: 15 },
    materials: [
      { id: 'm1', name: '超轻黏土套装', unitPrice: 38, stock: 20, allocatedPerPerson: 1 },
      { id: 'm3', name: '手工彩纸大礼包', unitPrice: 18, stock: 30, allocatedPerPerson: 1 },
    ],
    notifications: defaultNotifications,
  },
  {
    id: 'tpl_default_paint',
    name: '水彩启蒙班',
    description: '5-10岁儿童水彩画体验，专业老师带领完成一幅作品',
    createdAt: '2026-06-01 10:15',
    ageRule: { minAge: 5, maxAge: 10, maxCapacity: 10 },
    materials: [
      { id: 'm2', name: '儿童水彩颜料12色', unitPrice: 52, stock: 15, allocatedPerPerson: 1 },
    ],
    notifications: defaultNotifications,
  },
];
