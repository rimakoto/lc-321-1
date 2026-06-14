import { useState } from 'react';
import {
  Upload,
  Sparkles,
  Trash2,
  Plus,
  Save,
  Users,
  Baby,
  BarChart3,
  AlertCircle,
  Clock,
} from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import type { Enrollee } from '@/types';

const statusLabel: Record<Enrollee['status'], { text: string; cls: string }> = {
  pending: { text: '待处理', cls: 'bg-gray-100 text-gray-600' },
  approved: { text: '已通过', cls: 'bg-status-approved/15 text-status-approved' },
  waitlist: { text: '候补', cls: 'bg-status-waitlist/20 text-amber-700' },
  rejected: { text: '已拒绝', cls: 'bg-status-rejected/15 text-status-rejected' },
};

export default function StepImport() {
  const {
    enrollees,
    importMockData,
    clearEnrollees,
    addEnrollee,
    removeEnrollee,
    getAgeDistribution,
    saveDraft,
    lastSavedAt,
    nextStep,
  } = useAppStore();

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ childName: '', age: 5, parentName: '', phone: '' });
  const [justSaved, setJustSaved] = useState(false);

  const ageDist = getAgeDistribution();
  const total = enrollees.length;

  const handleSave = () => {
    saveDraft();
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.childName || !form.parentName || !form.phone) return;
    addEnrollee(form);
    setForm({ childName: '', age: 5, parentName: '', phone: '' });
    setShowForm(false);
  };

  return (
    <div className="animate-slide-up space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-gray-900 mb-1">
            <span className="text-brand-500">第一步 ·</span> 导入报名名单
          </h2>
          <p className="text-gray-500 text-sm md:text-base">
            从报名系统导入数据，或一键加载示例名单查看效果
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleSave}
            className={`px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all ${
              justSaved
                ? 'bg-status-approved text-white'
                : 'bg-white border border-brand-200 text-brand-600 hover:bg-brand-50'
            }`}
          >
            <Save className="w-4 h-4" />
            {justSaved ? '已保存 ✓' : lastSavedAt ? `上次保存 ${lastSavedAt.slice(5, 16)}` : '保存草稿'}
          </button>
          {total > 0 && (
            <button
              onClick={nextStep}
              className="px-5 py-2.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold shadow-lg shadow-brand-500/30 hover:shadow-hover transition-all active:scale-95"
            >
              下一步 →
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <StatCard icon={Users} label="报名总人数" value={total} color="brand" />
        {ageDist.slice(0, 3).map((d) => (
          <StatCard
            key={d.label}
            icon={Baby}
            label={d.label}
            value={d.count}
            color={d.count > 0 ? 'amber' : 'gray'}
          />
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-card border border-cream-200 overflow-hidden">
        <div className="p-4 md:p-5 border-b border-cream-200 flex items-center justify-between gap-3 flex-wrap bg-gradient-to-r from-cream-50 to-white">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-gray-800 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-brand-500" />
              报名列表
              {total > 0 && (
                <span className="text-xs font-normal bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full">
                  {total} 条
                </span>
              )}
            </h3>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={importMockData}
              className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium flex items-center gap-2 shadow-md shadow-brand-500/20 transition-all active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              一键导入示例
            </button>
            <button
              onClick={() => setShowForm((v) => !v)}
              className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-sm font-medium flex items-center gap-2 transition-all"
            >
              <Plus className="w-4 h-4" />
              手动添加
            </button>
            {total > 0 && (
              <button
                onClick={clearEnrollees}
                className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-sm font-medium flex items-center gap-2 transition-all"
              >
                <Trash2 className="w-4 h-4" />
                清空
              </button>
            )}
            <div className="px-3 py-2 rounded-xl bg-gray-50 text-gray-400 text-sm flex items-center gap-2 cursor-not-allowed">
              <Upload className="w-4 h-4" />
              导入CSV
            </div>
          </div>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="p-4 bg-cream-50 border-b border-cream-200 grid grid-cols-2 md:grid-cols-5 gap-3 animate-fade-in"
          >
            <input
              className="px-3 py-2 rounded-lg border border-brand-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
              placeholder="孩子姓名 *"
              value={form.childName}
              onChange={(e) => setForm({ ...form, childName: e.target.value })}
            />
            <input
              type="number"
              min={0}
              max={18}
              className="px-3 py-2 rounded-lg border border-brand-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
              placeholder="年龄"
              value={form.age}
              onChange={(e) => setForm({ ...form, age: Number(e.target.value) })}
            />
            <input
              className="px-3 py-2 rounded-lg border border-brand-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
              placeholder="家长姓名 *"
              value={form.parentName}
              onChange={(e) => setForm({ ...form, parentName: e.target.value })}
            />
            <input
              className="px-3 py-2 rounded-lg border border-brand-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-300"
              placeholder="联系电话 *"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium transition-all"
            >
              确认添加
            </button>
          </form>
        )}

        {total === 0 ? (
          <div className="p-12 md:p-20 text-center">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-brand-100 via-cream-100 to-amber-50 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-inner">
                <Users className="w-10 h-10 text-brand-400" />
              </div>
            </div>
            <h4 className="text-xl font-bold text-gray-700 mb-2">还没有报名数据</h4>
            <p className="text-gray-500 mb-6 max-w-md mx-auto">
              点击「一键导入示例」加载 20 条演示报名数据，或手动添加 / 导入CSV文件
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={importMockData}
                className="px-6 py-3 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-semibold shadow-lg shadow-brand-500/30 hover:shadow-hover transition-all active:scale-95 flex items-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                一键导入示例数据
              </button>
            </div>
            <div className="mt-8 text-xs text-gray-400 flex items-center justify-center gap-1">
              <AlertCircle className="w-3 h-3" />
              数据仅在本地保存，不会上传服务器
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-cream-50 text-gray-500 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3 text-left font-semibold">#</th>
                  <th className="px-5 py-3 text-left font-semibold">孩子姓名</th>
                  <th className="px-5 py-3 text-left font-semibold">年龄</th>
                  <th className="px-5 py-3 text-left font-semibold">家长姓名</th>
                  <th className="px-5 py-3 text-left font-semibold">联系电话</th>
                  <th className="px-5 py-3 text-left font-semibold">报名时间</th>
                  <th className="px-5 py-3 text-left font-semibold">当前状态</th>
                  <th className="px-5 py-3 text-center font-semibold">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {enrollees.map((e, idx) => {
                  const s = statusLabel[e.status];
                  return (
                    <tr
                      key={e.id}
                      className="hover:bg-cream-50/50 transition-colors group"
                    >
                      <td className="px-5 py-4 text-gray-400 font-mono">{idx + 1}</td>
                      <td className="px-5 py-4 font-semibold text-gray-800">
                        {e.childName}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold ${
                            e.age < 4
                              ? 'bg-rose-50 text-rose-600'
                              : e.age > 9
                              ? 'bg-amber-50 text-amber-600'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          <Baby className="w-3 h-3" />
                          {e.age}岁
                        </span>
                      </td>
                      <td className="px-5 py-4 text-gray-700">{e.parentName}</td>
                      <td className="px-5 py-4 text-gray-600 font-mono text-xs">
                        {e.phone}
                      </td>
                      <td className="px-5 py-4 text-gray-500 text-xs flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {e.registeredAt.slice(5)}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-lg text-xs font-medium ${s.cls}`}
                        >
                          {s.text}
                          {e.status === 'waitlist' && e.waitlistRank && (
                            <span className="ml-1">#{e.waitlistRank}</span>
                          )}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-center">
                        <button
                          onClick={() => removeEnrollee(e.id)}
                          className="p-1.5 rounded-lg text-gray-400 hover:text-rose-500 hover:bg-rose-50 transition-all opacity-0 group-hover:opacity-100"
                          title="删除"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  color: 'brand' | 'amber' | 'gray';
}) {
  const colors = {
    brand: 'from-brand-500 to-orange-400 text-brand-50',
    amber: 'from-amber-400 to-yellow-300 text-amber-600',
    gray: 'from-gray-200 to-gray-100 text-gray-500',
  };
  return (
    <div className="bg-white rounded-2xl shadow-card border border-cream-200 p-4 md:p-5 transition-all hover:shadow-hover">
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 md:w-11 md:h-11 rounded-xl bg-gradient-to-br ${colors[color]} flex items-center justify-center`}
        >
          <Icon className="w-5 h-5 md:w-5 md:h-5 text-white drop-shadow-sm" />
        </div>
        <div className="min-w-0">
          <div className="text-xs md:text-sm text-gray-500 truncate">{label}</div>
          <div className="text-xl md:text-2xl font-bold text-gray-800 font-display">
            {value}
            <span className="text-sm font-normal text-gray-400 ml-0.5">人</span>
          </div>
        </div>
      </div>
    </div>
  );
}
