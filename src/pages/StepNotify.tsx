import {
  Send,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowLeft,
  Save,
  RotateCcw,
  Eye,
  MessageSquare,
  UserRound,
  Phone,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Hash,
} from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { useState } from 'react';
import type { NotificationType, Enrollee } from '@/types';

const TABS: {
  type: NotificationType;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  accent: string;
  getList: () => Enrollee[];
}[] = [
  {
    type: 'approved',
    label: '录取通知',
    icon: CheckCircle2,
    color: 'from-emerald-500 to-green-500',
    accent: 'emerald',
    getList: () => useAppStore.getState().getApprovedEnrollees(),
  },
  {
    type: 'waitlist',
    label: '候补通知',
    icon: Clock,
    color: 'from-amber-500 to-yellow-500',
    accent: 'amber',
    getList: () => useAppStore.getState().getWaitlistedEnrollees(),
  },
  {
    type: 'rejected',
    label: '未通过通知',
    icon: XCircle,
    color: 'from-rose-500 to-red-500',
    accent: 'rose',
    getList: () => useAppStore.getState().getRejectedEnrollees(),
  },
];

const VARIABLES = [
  { key: '{childName}', label: '孩子姓名', desc: '李小豆' },
  { key: '{parentName}', label: '家长姓名', desc: '李明' },
  { key: '{age}', label: '孩子年龄', desc: '5' },
  { key: '{phone}', label: '联系电话', desc: '138****8001' },
  { key: '{minAge}', label: '最小年龄', desc: '4' },
  { key: '{maxAge}', label: '最大年龄', desc: '9' },
  { key: '{maxCapacity}', label: '名额上限', desc: '12' },
  { key: '{waitlistRank}', label: '候补顺位', desc: '3' },
];

export default function StepNotify() {
  const {
    notifications,
    updateNotification,
    resetNotifications,
    getApprovedEnrollees,
    getWaitlistedEnrollees,
    getRejectedEnrollees,
    getPersonalizedSms,
    saveDraft,
    prevStep,
    nextStep,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<NotificationType>('approved');
  const [previewIdx, setPreviewIdx] = useState(0);
  const [justSaved, setJustSaved] = useState(false);

  const handleSave = () => {
    saveDraft();
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1500);
  };

  const lists = {
    approved: getApprovedEnrollees(),
    waitlist: getWaitlistedEnrollees(),
    rejected: getRejectedEnrollees(),
  };
  const currentList = lists[activeTab];
  const currentContent = notifications[activeTab];
  const currentPreview =
    currentList.length > 0
      ? getPersonalizedSms(currentList[Math.min(previewIdx, currentList.length - 1)].id, activeTab)
      : '';

  const totalToSend =
    lists.approved.length + lists.waitlist.length + lists.rejected.length;

  const insertVar = (k: string) => {
    updateNotification(activeTab, currentContent + k);
  };

  const chars = currentContent.length;
  const smsCount = Math.ceil(chars / 70);

  return (
    <div className="animate-slide-up space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-gray-900 mb-1">
            <span className="text-brand-500">第四步 ·</span> 生成通知短信
          </h2>
          <p className="text-gray-500 text-sm md:text-base">
            编辑三类短信草稿，动态变量将自动替换；切换名单实时预览效果
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={prevStep}
            className="px-4 py-2 rounded-xl bg-white border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 transition-all flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            上一步
          </button>
          <button
            onClick={handleSave}
            className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all ${
              justSaved
                ? 'bg-status-approved text-white'
                : 'bg-white border border-brand-200 text-brand-600 hover:bg-brand-50'
            }`}
          >
            <Save className="w-4 h-4" />
            {justSaved ? '已保存 ✓' : '保存草稿'}
          </button>
          <button
            onClick={nextStep}
            disabled={totalToSend === 0}
            className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold shadow-lg shadow-brand-500/30 hover:shadow-hover transition-all active:scale-95 disabled:shadow-none disabled:active:scale-100 flex items-center gap-2"
          >
            下一步 →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 md:gap-4">
        {TABS.map((t) => {
          const Icon = t.icon;
          const count = t.getList().length;
          const active = activeTab === t.type;
          return (
            <button
              key={t.type}
              onClick={() => {
                setActiveTab(t.type);
                setPreviewIdx(0);
              }}
              className={`rounded-2xl p-4 md:p-5 text-left transition-all border-2 ${
                active
                  ? 'border-transparent shadow-hover scale-[1.02]'
                  : 'bg-white border-cream-200 hover:border-brand-100 shadow-card'
              } ${
                active
                  ? t.accent === 'emerald'
                    ? 'bg-gradient-to-br from-emerald-50 to-green-50'
                    : t.accent === 'amber'
                    ? 'bg-gradient-to-br from-amber-50 to-yellow-50'
                    : 'bg-gradient-to-br from-rose-50 to-red-50'
                  : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-10 h-10 md:w-11 md:h-11 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center text-white shadow-md`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm md:text-base font-bold text-gray-800">
                      {t.label}
                    </span>
                    {active && (
                      <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
                    )}
                  </div>
                  <div className="mt-1 text-xs text-gray-500">
                    {count > 0 ? (
                      <>
                        将发送给 <b className="text-gray-700">{count}</b> 位家长
                      </>
                    ) : (
                      <span className="text-gray-400">暂无可发送对象</span>
                    )}
                  </div>
                </div>
                <div
                  className={`text-2xl md:text-3xl font-display font-bold ${
                    active ? 'text-gray-700' : 'text-gray-300'
                  }`}
                >
                  {count}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {totalToSend === 0 ? (
        <div className="rounded-2xl p-12 bg-white border border-cream-200 shadow-card text-center">
          <div className="w-24 h-24 mx-auto mb-5 rounded-full bg-cream-100 flex items-center justify-center">
            <MessageSquare className="w-12 h-12 text-brand-300" />
          </div>
          <h4 className="text-lg font-bold text-gray-700 mb-1">暂无可通知名单</h4>
          <p className="text-gray-500 text-sm">
            请返回前两步完成名单导入与资格校验
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-card border border-cream-200 overflow-hidden">
            <div className="p-4 md:p-5 border-b border-cream-200 flex items-center justify-between gap-3 flex-wrap bg-gradient-to-r from-cream-50 to-white">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-brand-500" />
                编辑草稿 · {TABS.find((t) => t.type === activeTab)!.label}
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">
                  {chars} 字 · {smsCount} 条计费
                </span>
                <button
                  onClick={() => {
                    const tpl = {
                      approved:
                        '【小手造坊】尊敬的{parentName}家长，您好！您的孩子{childName}（{age}岁）已成功录取本周六"亲子手作课"。请于当天上午9:30前到达工作室，名额已为您保留。如有疑问请回复短信或致电 400-123-4567。',
                      waitlist:
                        '【小手造坊】尊敬的{parentName}家长，您好！当前报名已满，您的孩子{childName}已进入候补名单第{waitlistRank}顺位。如有名额释放我们将第一时间通知您。感谢您的关注与理解！退订回T。',
                      rejected:
                        '【小手造坊】尊敬的{parentName}家长，很抱歉通知您：{childName}暂不符合本次"亲子手作课"的报名要求（本次活动适合{minAge}-{maxAge}岁儿童）。期待下次活动与您相遇！退订回T。',
                    };
                    updateNotification(activeTab, tpl[activeTab]);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-600 text-xs font-medium flex items-center gap-1.5 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  恢复默认模板
                </button>
                <button
                  onClick={resetNotifications}
                  className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-medium flex items-center gap-1.5 transition-all"
                  title="重置三类模板"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  全部重置
                </button>
              </div>
            </div>
            <div className="p-4 md:p-5 space-y-4">
              <div>
                <textarea
                  value={currentContent}
                  onChange={(e) => updateNotification(activeTab, e.target.value)}
                  rows={10}
                  className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-cream-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-300 focus:border-brand-300 transition-all text-sm leading-relaxed resize-none font-sans"
                  placeholder="请输入短信内容，使用下方变量插入动态信息..."
                />
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-600 mb-2 flex items-center gap-1">
                  <Hash className="w-3.5 h-3.5" />
                  可插入变量（点击追加到末尾）
                </div>
                <div className="flex flex-wrap gap-2">
                  {VARIABLES.map((v) => (
                    <button
                      key={v.key}
                      onClick={() => insertVar(v.key)}
                      className="group px-2.5 py-1.5 rounded-lg bg-brand-50 hover:bg-brand-100 border border-brand-200 text-brand-700 text-xs font-mono transition-all relative"
                    >
                      {v.key}
                      <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 rounded-md bg-gray-800 text-white text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-10">
                        {v.label}：{v.desc}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl shadow-hover overflow-hidden text-white">
            <div className="p-4 md:p-5 border-b border-white/10 flex items-center justify-between">
              <h3 className="font-bold flex items-center gap-2">
                <Eye className="w-4 h-4 text-brand-400" />
                实时预览
              </h3>
              {currentList.length > 0 && (
                <div className="flex items-center gap-1 bg-white/10 rounded-xl p-1">
                  <button
                    onClick={() => setPreviewIdx(Math.max(0, previewIdx - 1))}
                    disabled={previewIdx === 0}
                    className="w-7 h-7 rounded-lg hover:bg-white/10 disabled:opacity-30 flex items-center justify-center transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-2 text-xs font-mono">
                    {previewIdx + 1} / {currentList.length}
                  </span>
                  <button
                    onClick={() =>
                      setPreviewIdx(Math.min(currentList.length - 1, previewIdx + 1))
                    }
                    disabled={previewIdx >= currentList.length - 1}
                    className="w-7 h-7 rounded-lg hover:bg-white/10 disabled:opacity-30 flex items-center justify-center transition-all"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="p-4 md:p-5 space-y-4 min-h-[440px]">
              {currentList.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 text-white/40">
                  <Send className="w-12 h-12 mb-3 opacity-50" />
                  <p>当前分类暂无收件人</p>
                </div>
              ) : (
                <>
                  {(() => {
                    const e = currentList[previewIdx];
                    return (
                      <>
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-400 to-orange-400 flex items-center justify-center font-bold text-white shadow-lg">
                            {e.parentName.charAt(0)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <UserRound className="w-3.5 h-3.5 text-white/50" />
                              <span className="text-sm font-semibold truncate">
                                {e.parentName}（{e.childName}家长）
                              </span>
                            </div>
                            <div className="flex items-center gap-2 mt-0.5">
                              <Phone className="w-3 h-3 text-white/40" />
                              <span className="text-xs text-white/60 font-mono">
                                {e.phone}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="relative pl-4">
                          <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-400 via-amber-400 to-transparent rounded-full" />
                          <div className="bg-white/5 rounded-2xl rounded-tl-sm p-4 border border-white/10">
                            <p className="text-sm leading-7 text-white/90 whitespace-pre-wrap">
                              {currentPreview || (
                                <span className="text-white/30 italic">
                                  请在左侧编辑短信内容...
                                </span>
                              )}
                            </p>
                            <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-white/40">
                              <span>
                                {new Date().toLocaleString('zh-CN', { hour12: false })}
                              </span>
                              <span className="font-mono">
                                {currentPreview.length} 字符 ·{' '}
                                {Math.ceil(currentPreview.length / 70)} 条
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-2">
                          <button className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-brand-500 to-orange-400 hover:from-brand-600 hover:to-orange-500 text-white text-sm font-semibold shadow-lg shadow-brand-500/20 transition-all flex items-center justify-center gap-1.5 active:scale-[0.98]">
                            <Send className="w-4 h-4" />
                            批量发送（演示）
                          </button>
                          <button className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white/80 text-sm font-medium transition-all">
                            导出CSV
                          </button>
                        </div>
                      </>
                    );
                  })()}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
