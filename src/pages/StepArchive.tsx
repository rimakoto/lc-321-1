import {
  Archive,
  ArrowLeft,
  CheckCircle2,
  Clock,
  XCircle,
  Users,
  Coins,
  Package,
  Save,
  FileText,
  Copy,
  Trash2,
  Sparkles,
  RotateCcw,
  Award,
  PieChart,
  CalendarCheck,
  TrendingUp,
  Bookmark,
  Download,
} from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { useState } from 'react';

export default function StepArchive() {
  const {
    getStatistics,
    ageRule,
    materials,
    templates,
    saveAsTemplate,
    applyTemplate,
    deleteTemplate,
    prevStep,
    resetAll,
  } = useAppStore();

  const stats = getStatistics();
  const [tplName, setTplName] = useState('');
  const [tplDesc, setTplDesc] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [appliedId, setAppliedId] = useState<string | null>(null);

  const handleSaveTemplate = () => {
    if (!tplName.trim()) return;
    saveAsTemplate(tplName.trim(), tplDesc.trim());
    setTplName('');
    setTplDesc('');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2200);
  };

  const handleApply = (id: string) => {
    applyTemplate(id);
    setAppliedId(id);
    setTimeout(() => setAppliedId(null), 1500);
  };

  return (
    <div className="animate-slide-up space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-gray-900 mb-1">
            <span className="text-brand-500">第五步 ·</span> 归档与复盘
          </h2>
          <p className="text-gray-500 text-sm md:text-base">
            查看活动数据概览，保存配置为可复用模板，下次活动一键套用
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
            onClick={resetAll}
            className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-sm font-medium transition-all flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" />
            重置向导
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <StatCard
          icon={Users}
          label="报名总数"
          value={stats.total}
          suffix="人"
          color="brand"
        />
        <StatCard
          icon={Award}
          label="录取率"
          value={stats.approveRate}
          suffix="%"
          color="emerald"
          sub={`${stats.approved}/${stats.total}`}
        />
        <StatCard
          icon={Clock}
          label="候补人数"
          value={stats.waitlist}
          suffix="人"
          color="amber"
        />
        <StatCard
          icon={Coins}
          label="材料总成本"
          value={stats.totalCost}
          prefix="¥"
          color="orange"
          warning={stats.shortageCount > 0}
          sub={stats.shortageCount > 0 ? `⚠ ${stats.shortageCount}项材料不足` : undefined}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-2xl shadow-card border border-cream-200 overflow-hidden">
            <div className="p-4 md:p-5 border-b border-cream-200 bg-gradient-to-r from-brand-50 to-cream-50 flex items-center justify-between">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <PieChart className="w-5 h-5 text-brand-500" />
                录取分布
              </h3>
              <span className="text-xs text-gray-500">
                按资格最终状态统计
              </span>
            </div>
            <div className="p-5 space-y-4">
              {[
                {
                  label: '已录取',
                  count: stats.approved,
                  color: 'bg-status-approved',
                  icon: CheckCircle2,
                  textCls: 'text-emerald-700',
                  bgCls: 'bg-emerald-50',
                  borderCls: 'border-emerald-100',
                },
                {
                  label: '候补名单',
                  count: stats.waitlist,
                  color: 'bg-status-waitlist',
                  icon: Clock,
                  textCls: 'text-amber-700',
                  bgCls: 'bg-amber-50',
                  borderCls: 'border-amber-100',
                },
                {
                  label: '未通过',
                  count: stats.rejected,
                  color: 'bg-status-rejected',
                  icon: XCircle,
                  textCls: 'text-rose-700',
                  bgCls: 'bg-rose-50',
                  borderCls: 'border-rose-100',
                },
              ].map((it) => {
                const Icon = it.icon;
                const pct = stats.total > 0 ? (it.count / stats.total) * 100 : 0;
                return (
                  <div
                    key={it.label}
                    className={`p-4 rounded-xl ${it.bgCls} border ${it.borderCls}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm">
                          <Icon className={`w-4 h-4 ${it.textCls}`} />
                        </div>
                        <span className={`font-semibold ${it.textCls}`}>{it.label}</span>
                      </div>
                      <div className="text-right">
                        <div className={`text-xl font-bold font-display ${it.textCls}`}>
                          {it.count}
                          <span className="text-xs font-normal text-gray-500 ml-1">人</span>
                        </div>
                        <div className="text-[11px] text-gray-500">
                          {pct.toFixed(0)}%
                        </div>
                      </div>
                    </div>
                    <div className="h-2 bg-white/70 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${it.color}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-card border border-cream-200 overflow-hidden">
            <div className="p-4 md:p-5 border-b border-cream-200 bg-gradient-to-r from-amber-50 to-yellow-50 flex items-center justify-between">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <CalendarCheck className="w-5 h-5 text-amber-600" />
                规则与材料摘要
              </h3>
              <span className="text-xs text-gray-500">本次活动配置</span>
            </div>
            <div className="p-5 space-y-5">
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  资格规则
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <InfoPill label="最小年龄" value={`${ageRule.minAge}岁`} />
                  <InfoPill label="最大年龄" value={`${ageRule.maxAge}岁`} />
                  <InfoPill label="名额上限" value={`${ageRule.maxCapacity}人`} />
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <Package className="w-3 h-3" />
                  材料配置（{materials.length}项）
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {materials.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between p-2.5 rounded-lg bg-cream-50 border border-cream-200"
                    >
                      <span className="text-sm font-medium text-gray-700 truncate">
                        {m.name}
                      </span>
                      <div className="flex items-center gap-2 text-xs flex-shrink-0">
                        <span className="text-brand-600 font-mono">
                          ×{m.allocatedPerPerson}
                        </span>
                        <span className="text-gray-400">|</span>
                        <span className="text-gray-600 font-mono">库存{m.stock}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="bg-gradient-to-br from-brand-500 via-orange-400 to-amber-400 rounded-2xl p-5 md:p-6 text-white shadow-xl shadow-brand-500/25 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10" />
            <div className="absolute -bottom-20 -left-10 w-48 h-48 rounded-full bg-white/5" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                  <Save className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">保存为活动模板</h3>
                  <p className="text-white/80 text-xs">下次活动一键套用，无需重新配置</p>
                </div>
              </div>
              <div className="space-y-3">
                <input
                  className="w-full px-4 py-3 rounded-xl bg-white/95 text-gray-800 text-sm focus:outline-none focus:ring-4 focus:ring-white/30 placeholder-gray-400 shadow-inner"
                  placeholder="模板名称，如：周末黏土基础班"
                  value={tplName}
                  onChange={(e) => setTplName(e.target.value)}
                />
                <textarea
                  rows={2}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/95 text-gray-800 text-sm focus:outline-none focus:ring-4 focus:ring-white/30 placeholder-gray-400 resize-none shadow-inner"
                  placeholder="模板描述（可选），如：适合4-8岁，含黏土和彩纸材料..."
                  value={tplDesc}
                  onChange={(e) => setTplDesc(e.target.value)}
                />
                <button
                  onClick={handleSaveTemplate}
                  disabled={!tplName.trim() || showSuccess}
                  className={`w-full py-3 rounded-xl text-white font-semibold transition-all flex items-center justify-center gap-2 active:scale-[0.98] ${
                    showSuccess
                      ? 'bg-emerald-500 shadow-lg'
                      : 'bg-gray-900/30 hover:bg-gray-900/40 backdrop-blur disabled:opacity-50 disabled:cursor-not-allowed'
                  }`}
                >
                  {showSuccess ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      模板已保存 ✓
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5" />
                      保存活动配置
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-card border border-cream-200 overflow-hidden">
            <div className="p-4 md:p-5 border-b border-cream-200 flex items-center justify-between bg-gradient-to-r from-emerald-50 to-green-50">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-emerald-600" />
                可复用模板
                <span className="text-xs font-normal bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
                  {templates.length}
                </span>
              </h3>
            </div>
            <div className="p-4 md:p-5 space-y-3 max-h-[480px] overflow-y-auto custom-scroll">
              {templates.length === 0 ? (
                <div className="py-10 text-center text-gray-400 text-sm">
                  <FileText className="w-10 h-10 mx-auto mb-2 opacity-40" />
                  <div>还没有保存的模板</div>
                  <div className="text-xs mt-1">保存当前配置即可复用</div>
                </div>
              ) : (
                templates.map((t) => (
                  <div
                    key={t.id}
                    className={`p-4 rounded-xl border transition-all group ${
                      appliedId === t.id
                        ? 'bg-emerald-50 border-emerald-300 ring-2 ring-emerald-200'
                        : 'bg-cream-50/50 border-cream-200 hover:bg-white hover:border-brand-200 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-gray-800 truncate flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-brand-500" />
                          {t.name}
                          {appliedId === t.id && (
                            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500 text-white">
                              已应用
                            </span>
                          )}
                        </div>
                        {t.description && (
                          <div className="text-xs text-gray-500 mt-1 line-clamp-2">
                            {t.description}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      <span className="text-[11px] px-2 py-0.5 rounded-md bg-white border border-gray-100 text-gray-600">
                        {t.ageRule.minAge}-{t.ageRule.maxAge}岁
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-md bg-white border border-gray-100 text-gray-600">
                        限{t.ageRule.maxCapacity}人
                      </span>
                      <span className="text-[11px] px-2 py-0.5 rounded-md bg-white border border-gray-100 text-gray-600">
                        {t.materials.length}项材料
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-cream-200/70">
                      <span className="text-[10px] text-gray-400 font-mono">
                        {t.createdAt}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleApply(t.id)}
                          className="px-3 py-1.5 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-xs font-medium transition-all flex items-center gap-1.5"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          套用
                        </button>
                        <button
                          onClick={() => deleteTemplate(t.id)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-rose-500 hover:bg-rose-50 transition-all"
                          title="删除模板"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="rounded-2xl p-5 bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-200">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                <Download className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="flex-1">
                <div className="font-bold text-emerald-800 mb-1">完成本次审核流程</div>
                <p className="text-xs text-emerald-900/70 leading-relaxed mb-3">
                  所有配置已就绪。可保存为模板供后续活动复用，或重置流程进行下一次审核。
                </p>
                <button
                  onClick={resetAll}
                  className="px-4 py-2 rounded-lg bg-white border border-emerald-200 text-emerald-700 text-xs font-semibold hover:bg-emerald-50 transition-all flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  开始新一次审核流程
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  prefix,
  suffix,
  color,
  sub,
  warning,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  color: 'brand' | 'emerald' | 'amber' | 'orange';
  sub?: string;
  warning?: boolean;
}) {
  const c = {
    brand: 'from-brand-500 to-orange-400',
    emerald: 'from-emerald-400 to-green-500',
    amber: 'from-amber-400 to-yellow-500',
    orange: 'from-orange-400 to-red-400',
  }[color];
  return (
    <div
      className={`bg-white rounded-2xl shadow-card border p-4 md:p-5 transition-all hover:shadow-hover ${
        warning ? 'border-rose-200 ring-2 ring-rose-100' : 'border-cream-200'
      }`}
    >
      <div className="flex items-start gap-3">
        <div
          className={`w-10 h-10 md:w-11 md:h-11 rounded-xl bg-gradient-to-br ${c} flex items-center justify-center shadow-sm`}
        >
          <Icon className="w-5 h-5 text-white drop-shadow-sm" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-xs md:text-sm text-gray-500 truncate">{label}</div>
          <div className="text-xl md:text-2xl font-bold text-gray-800 font-display leading-tight">
            {prefix}
            {value.toLocaleString()}
            {suffix && <span className="text-sm font-normal text-gray-400 ml-0.5">{suffix}</span>}
          </div>
          {sub && (
            <div
              className={`text-[11px] mt-0.5 ${
                warning ? 'text-rose-600 font-semibold' : 'text-gray-400'
              }`}
            >
              {sub}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-3 py-2 rounded-lg bg-cream-50 border border-cream-200 text-center">
      <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-0.5">
        {label}
      </div>
      <div className="font-bold text-gray-800">{value}</div>
    </div>
  );
}
