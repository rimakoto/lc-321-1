import {
  CheckCircle2,
  Clock as ClockIcon,
  XCircle,
  Baby,
  Users,
  ArrowLeft,
  Save,
  SlidersHorizontal,
  Sparkles,
  AlertTriangle,
  GripVertical,
} from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import type { Enrollee, EnrolleeStatus } from '@/types';
import { useState } from 'react';

export default function StepVerify() {
  const {
    enrollees,
    ageRule,
    updateAgeRule,
    recalculateStatuses,
    setEnrolleeStatus,
    getApprovedEnrollees,
    getWaitlistedEnrollees,
    getRejectedEnrollees,
    saveDraft,
    prevStep,
    nextStep,
  } = useAppStore();

  const approved = getApprovedEnrollees();
  const waitlisted = getWaitlistedEnrollees();
  const rejected = getRejectedEnrollees();
  const [justSaved, setJustSaved] = useState(false);

  const handleSave = () => {
    saveDraft();
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1500);
  };

  const capacityOverflow = approved.length > ageRule.maxCapacity;

  return (
    <div className="animate-slide-up space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-gray-900 mb-1">
            <span className="text-brand-500">第二步 ·</span> 校验报名资格
          </h2>
          <p className="text-gray-500 text-sm md:text-base">
            调整年龄规则与名额上限，系统自动分组；可手动拖动或点击调整名单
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
            className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold shadow-lg shadow-brand-500/30 hover:shadow-hover transition-all active:scale-95"
          >
            下一步 →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl shadow-card border border-cream-200 overflow-hidden">
            <div className="p-5 bg-gradient-to-r from-brand-50 to-cream-50 border-b border-cream-200 flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-brand-500" />
              <h3 className="font-bold text-gray-800">资格规则配置</h3>
            </div>
            <div className="p-5 space-y-6">
              <RuleSlider
                label="最小年龄"
                value={ageRule.minAge}
                min={0}
                max={12}
                suffix="岁"
                onChange={(v) => updateAgeRule({ minAge: Math.min(v, ageRule.maxAge) })}
                color="emerald"
              />
              <RuleSlider
                label="最大年龄"
                value={ageRule.maxAge}
                min={2}
                max={16}
                suffix="岁"
                onChange={(v) => updateAgeRule({ maxAge: Math.max(v, ageRule.minAge) })}
                color="orange"
              />
              <RuleSlider
                label="名额上限"
                value={ageRule.maxCapacity}
                min={1}
                max={enrollees.length || 30}
                suffix="人"
                onChange={(v) => updateAgeRule({ maxCapacity: v })}
                color="brand"
              />
              <div className="pt-3 border-t border-cream-200">
                <button
                  onClick={recalculateStatuses}
                  className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-brand-500 to-orange-400 hover:from-brand-600 hover:to-orange-500 text-white font-semibold transition-all shadow-md shadow-brand-500/20 flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  <Sparkles className="w-4 h-4" />
                  按规则重新自动分配
                </button>
              </div>
            </div>
          </div>

          {capacityOverflow && (
            <div className="rounded-2xl p-4 bg-rose-50 border border-rose-200 flex items-start gap-3 animate-shake">
              <AlertTriangle className="w-5 h-5 text-rose-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-rose-700">
                <div className="font-semibold mb-1">名额超出警告</div>
                <div>
                  当前通过人数 {approved.length} 已超出上限 {ageRule.maxCapacity} 人，
                  建议点击上方「重新自动分配」或手动调整。
                </div>
              </div>
            </div>
          )}

          {waitlisted.length > 0 && (
            <div className="rounded-2xl p-5 bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-200">
              <div className="flex items-center gap-2 text-amber-800 font-semibold mb-2">
                <ClockIcon className="w-5 h-5" />
                候补说明（自动生成）
              </div>
              <p className="text-sm text-amber-900/80 leading-relaxed">
                本次共 <b>{waitlisted.length}</b> 位小朋友进入候补名单。
                候补顺位按 <b>报名先后顺序</b> 排列，
                {approved.length >= ageRule.maxCapacity
                  ? `当前录取已达上限 ${ageRule.maxCapacity} 人，`
                  : ''}
                如已录取家庭有放弃，将按顺位第 1 名依次通知。每封通知短信将自动包含对应顺位编号。
              </p>
            </div>
          )}
        </div>

        <div className="lg:col-span-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <GroupColumn
              title="已通过"
              subtitle={`${approved.length} / ${ageRule.maxCapacity} 人`}
              color="emerald"
              icon={CheckCircle2}
              progress={Math.min(100, (approved.length / ageRule.maxCapacity) * 100)}
              warning={capacityOverflow}
            >
              <EnrolleeCards
                list={approved}
                targetStatus="approved"
                onMove={setEnrolleeStatus}
              />
            </GroupColumn>

            <GroupColumn
              title="候补名单"
              subtitle={`${waitlisted.length} 人`}
              color="amber"
              icon={ClockIcon}
              progress={0}
            >
              <EnrolleeCards
                list={waitlisted}
                targetStatus="waitlist"
                onMove={setEnrolleeStatus}
                showRank
              />
            </GroupColumn>

            <GroupColumn
              title="未通过"
              subtitle={`${rejected.length} 人`}
              color="rose"
              icon={XCircle}
              progress={0}
            >
              <EnrolleeCards
                list={rejected}
                targetStatus="rejected"
                onMove={setEnrolleeStatus}
              />
            </GroupColumn>
          </div>
        </div>
      </div>
    </div>
  );
}

function RuleSlider({
  label,
  value,
  min,
  max,
  suffix,
  onChange,
  color,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  suffix: string;
  onChange: (v: number) => void;
  color: 'emerald' | 'orange' | 'brand';
}) {
  const colorMap = {
    emerald: 'text-emerald-600 bg-emerald-500',
    orange: 'text-orange-500 bg-orange-400',
    brand: 'text-brand-600 bg-brand-500',
  };
  const pct = ((value - min) / Math.max(1, max - min)) * 100;
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span
          className={`text-lg font-bold font-display ${colorMap[color].split(' ')[0]}`}
        >
          {value}
          <span className="text-xs font-normal text-gray-500 ml-0.5">{suffix}</span>
        </span>
      </div>
      <div className="relative">
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              colorMap[color].split(' ')[1]
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div
          className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-4 border-white shadow-md transition-all duration-300 pointer-events-none ${
            colorMap[color].split(' ')[1]
          }`}
          style={{ left: `calc(${pct}% - 10px)` }}
        />
      </div>
      <div className="flex justify-between mt-1 text-xs text-gray-400">
        <span>{min}{suffix}</span>
        <span>{max}{suffix}</span>
      </div>
    </div>
  );
}

function GroupColumn({
  title,
  subtitle,
  color,
  icon: Icon,
  progress,
  warning,
  children,
}: {
  title: string;
  subtitle: string;
  color: 'emerald' | 'amber' | 'rose';
  icon: React.ComponentType<{ className?: string }>;
  progress: number;
  warning?: boolean;
  children: React.ReactNode;
}) {
  const colors = {
    emerald: {
      bg: 'from-emerald-50 to-green-50',
      border: 'border-emerald-100',
      text: 'text-emerald-700',
      badge: 'bg-status-approved/15 text-status-approved',
      bar: 'bg-status-approved',
      ring: 'hover:ring-emerald-200',
    },
    amber: {
      bg: 'from-amber-50 to-yellow-50',
      border: 'border-amber-100',
      text: 'text-amber-700',
      badge: 'bg-status-waitlist/20 text-amber-700',
      bar: 'bg-status-waitlist',
      ring: 'hover:ring-amber-200',
    },
    rose: {
      bg: 'from-rose-50 to-red-50',
      border: 'border-rose-100',
      text: 'text-rose-700',
      badge: 'bg-status-rejected/15 text-status-rejected',
      bar: 'bg-status-rejected',
      ring: 'hover:ring-rose-200',
    },
  };
  const c = colors[color];
  return (
    <div
      className={`rounded-2xl border ${c.border} bg-gradient-to-br ${c.bg} p-4 transition-all hover:shadow-md ${warning ? 'ring-2 ring-rose-300' : ''}`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm`}>
            <Icon className={`w-4 h-4 ${c.text}`} />
          </div>
          <div>
            <div className={`text-sm font-bold ${c.text}`}>{title}</div>
            <div className="text-xs text-gray-500">{subtitle}</div>
          </div>
        </div>
      </div>
      {progress > 0 && (
        <div className="mb-3 h-1.5 bg-white/70 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${c.bar}`}
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1 -mr-1 custom-scroll">
        {children}
      </div>
    </div>
  );
}

function EnrolleeCards({
  list,
  targetStatus,
  onMove,
  showRank,
}: {
  list: Enrollee[];
  targetStatus: EnrolleeStatus;
  onMove: (id: string, status: EnrolleeStatus) => void;
  showRank?: boolean;
}) {
  if (list.length === 0) {
    return (
      <div className="py-10 text-center text-gray-400 text-xs">
        <Users className="w-8 h-8 mx-auto mb-2 opacity-40" />
        <div>暂无名单</div>
      </div>
    );
  }
  const nextOptions: { status: EnrolleeStatus; label: string; cls: string }[] = [
    targetStatus !== 'approved' && { status: 'approved', label: '→ 通过', cls: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700' },
    targetStatus !== 'waitlist' && { status: 'waitlist', label: '→ 候补', cls: 'bg-amber-50 hover:bg-amber-100 text-amber-700' },
    targetStatus !== 'rejected' && { status: 'rejected', label: '→ 拒绝', cls: 'bg-rose-50 hover:bg-rose-100 text-rose-700' },
  ].filter(Boolean) as typeof nextOptions;

  return (
    <>
      {list.map((e) => (
        <div
          key={e.id}
          className="bg-white rounded-xl p-3 border border-white shadow-sm hover:shadow-md transition-all group"
        >
          <div className="flex items-start gap-2">
            <GripVertical className="w-4 h-4 text-gray-300 mt-0.5 flex-shrink-0 opacity-0 group-hover:opacity-100" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-gray-800 text-sm truncate">
                  {e.childName}
                </span>
                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-brand-50 text-brand-700 text-[11px] font-bold">
                  <Baby className="w-3 h-3" />
                  {e.age}岁
                </span>
                {showRank && e.waitlistRank && (
                  <span className="px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-700 text-[11px] font-bold">
                    第{e.waitlistRank}顺位
                  </span>
                )}
              </div>
              <div className="mt-0.5 text-[11px] text-gray-500 truncate">
                {e.parentName} · {e.phone}
              </div>
              {e.status === 'rejected' && e.rejectReason && (
                <div className="mt-1 text-[11px] text-rose-500">
                  原因：{e.rejectReason}
                </div>
              )}
            </div>
          </div>
          <div className="mt-2 pt-2 border-t border-gray-50 flex items-center gap-1 flex-wrap">
            {nextOptions.map((o) => (
              <button
                key={o.status}
                onClick={() => onMove(e.id, o.status)}
                className={`px-2 py-1 rounded-md text-[11px] font-medium transition-all ${o.cls}`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
