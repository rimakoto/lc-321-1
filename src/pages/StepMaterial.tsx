import {
  Package,
  Plus,
  Minus,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  DollarSign,
  Box,
  ArrowLeft,
  Save,
  Tag,
  Coins,
  Boxes,
} from 'lucide-react';
import { useAppStore } from '@/store/appStore';
import { useState } from 'react';

export default function StepMaterial() {
  const {
    materials,
    updateMaterial,
    addMaterial,
    removeMaterial,
    getMaterialDemand,
    getTotalCost,
    getShortageMaterials,
    getApprovedEnrollees,
    saveDraft,
    prevStep,
    nextStep,
  } = useAppStore();

  const approved = getApprovedEnrollees();
  const demand = getMaterialDemand();
  const shortages = getShortageMaterials();
  const totalCost = getTotalCost();
  const [justSaved, setJustSaved] = useState(false);

  const [showAdd, setShowAdd] = useState(false);
  const [newMat, setNewMat] = useState({
    name: '',
    unitPrice: 0,
    stock: 0,
    allocatedPerPerson: 1,
  });

  const handleSave = () => {
    saveDraft();
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1500);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMat.name) return;
    addMaterial(newMat);
    setNewMat({ name: '', unitPrice: 0, stock: 0, allocatedPerPerson: 1 });
    setShowAdd(false);
  };

  const totalNeeded = demand.reduce((s, d) => s + d.needed, 0);
  const totalShortage = shortages.reduce((s, d) => s + d.shortage, 0);

  return (
    <div className="animate-slide-up space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-2xl md:text-3xl font-display font-bold text-gray-900 mb-1">
            <span className="text-brand-500">第三步 ·</span> 分配材料包
          </h2>
          <p className="text-gray-500 text-sm md:text-base">
            根据已通过 {approved.length} 位小朋友，自动计算所需材料清单与数量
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

      {approved.length === 0 ? (
        <div className="rounded-2xl p-12 bg-white border border-cream-200 shadow-card text-center">
          <div className="w-24 h-24 mx-auto mb-5 rounded-full bg-cream-100 flex items-center justify-center">
            <Boxes className="w-12 h-12 text-brand-300" />
          </div>
          <h4 className="text-lg font-bold text-gray-700 mb-1">暂无可分配对象</h4>
          <p className="text-gray-500 text-sm">
            当前没有通过审核的小朋友，请返回上一步完成资格校验
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <StatBlock
              icon={Boxes}
              label="录取人数"
              value={`${approved.length}人`}
              color="brand"
            />
            <StatBlock
              icon={Package}
              label="材料总需求"
              value={`${totalNeeded}件`}
              color="emerald"
            />
            <StatBlock
              icon={AlertTriangle}
              label="缺口数量"
              value={`${totalShortage}件`}
              color={totalShortage > 0 ? 'rose' : 'gray'}
            />
            <StatBlock
              icon={Coins}
              label="材料总成本"
              value={`¥${totalCost}`}
              color="amber"
            />
          </div>

          {shortages.length > 0 && (
            <div className="rounded-2xl p-4 md:p-5 bg-gradient-to-r from-rose-50 to-red-50 border border-rose-200 flex items-start gap-3 md:gap-4">
              <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center flex-shrink-0 animate-shake">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
              </div>
              <div className="flex-1">
                <div className="font-bold text-rose-800 mb-1">库存不足告警</div>
                <div className="text-sm text-rose-700/90 leading-relaxed">
                  以下材料数量不足以覆盖录取名单，请联系采购补足或调整录取：
                  <div className="mt-2 flex flex-wrap gap-2">
                    {shortages.map((s) => {
                      const m = materials.find((mm) => mm.id === s.materialId)!;
                      return (
                        <span
                          key={s.materialId}
                          className="px-3 py-1 rounded-lg bg-white border border-rose-200 text-rose-700 text-xs font-medium"
                        >
                          {m.name} · 缺{s.shortage}件
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-2xl shadow-card border border-cream-200 overflow-hidden">
            <div className="p-4 md:p-5 border-b border-cream-200 flex items-center justify-between gap-3 flex-wrap bg-gradient-to-r from-cream-50 to-white">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <Package className="w-5 h-5 text-brand-500" />
                材料清单
                <span className="text-xs font-normal bg-brand-100 text-brand-700 px-2 py-0.5 rounded-full">
                  {materials.length} 项
                </span>
              </h3>
              <button
                onClick={() => setShowAdd((v) => !v)}
                className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-sm font-medium flex items-center gap-2 transition-all"
              >
                <Plus className="w-4 h-4" />
                添加材料项
              </button>
            </div>

            {showAdd && (
              <form
                onSubmit={handleAdd}
                className="p-4 bg-emerald-50 border-b border-emerald-100 grid grid-cols-2 md:grid-cols-5 gap-3 animate-fade-in"
              >
                <input
                  className="col-span-2 px-3 py-2 rounded-lg border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                  placeholder="材料名称 *"
                  value={newMat.name}
                  onChange={(e) => setNewMat({ ...newMat, name: e.target.value })}
                />
                <input
                  type="number"
                  min={0}
                  className="px-3 py-2 rounded-lg border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                  placeholder="单价(元)"
                  value={newMat.unitPrice || ''}
                  onChange={(e) =>
                    setNewMat({ ...newMat, unitPrice: Number(e.target.value) })
                  }
                />
                <input
                  type="number"
                  min={0}
                  className="px-3 py-2 rounded-lg border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                  placeholder="现有库存"
                  value={newMat.stock || ''}
                  onChange={(e) =>
                    setNewMat({ ...newMat, stock: Number(e.target.value) })
                  }
                />
                <div className="flex gap-2">
                  <input
                    type="number"
                    min={1}
                    className="flex-1 px-3 py-2 rounded-lg border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
                    placeholder="每人分配"
                    value={newMat.allocatedPerPerson || ''}
                    onChange={(e) =>
                      setNewMat({
                        ...newMat,
                        allocatedPerPerson: Number(e.target.value),
                      })
                    }
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium transition-all"
                  >
                    添加
                  </button>
                </div>
              </form>
            )}

            <div className="divide-y divide-cream-100">
              {materials
                .map((m) => {
                  const d = demand.find((dd) => dd.materialId === m.id)!;
                  return { m, d };
                })
                .sort((a, b) => b.d.shortage - a.d.shortage)
                .map(({ m, d }) => {
                  const isShortage = d.shortage > 0;
                  return (
                    <div
                      key={m.id}
                      className={`p-4 md:p-5 transition-all hover:bg-cream-50/40 ${
                        isShortage ? 'bg-rose-50/40' : ''
                      }`}
                    >
                      <div className="grid grid-cols-12 gap-3 md:gap-4 items-center">
                        <div className="col-span-5 md:col-span-3 flex items-center gap-3 min-w-0">
                          <div
                            className={`w-11 h-11 md:w-12 md:h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                              isShortage
                                ? 'bg-rose-100 text-rose-600'
                                : 'bg-brand-100 text-brand-600'
                            }`}
                          >
                            <Box className="w-5 h-5 md:w-6 md:h-6" />
                          </div>
                          <div className="min-w-0">
                            <div className="font-semibold text-gray-800 truncate">
                              {m.name}
                            </div>
                            <div className="text-xs text-gray-500 flex items-center gap-1.5 mt-0.5">
                              <DollarSign className="w-3 h-3" />
                              单价 ¥{m.unitPrice}
                            </div>
                          </div>
                        </div>

                        <div className="col-span-7 md:col-span-2">
                          <div className="text-xs text-gray-500 mb-1">现有库存</div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() =>
                                updateMaterial(m.id, {
                                  stock: Math.max(0, m.stock - 1),
                                })
                              }
                              className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-all"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <input
                              type="number"
                              min={0}
                              value={m.stock}
                              onChange={(e) =>
                                updateMaterial(m.id, {
                                  stock: Math.max(0, Number(e.target.value)),
                                })
                              }
                              className="w-14 text-center px-2 py-1 rounded-lg border border-gray-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-300"
                            />
                            <button
                              onClick={() =>
                                updateMaterial(m.id, { stock: m.stock + 1 })
                              }
                              className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-all"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="col-span-5 md:col-span-2">
                          <div className="text-xs text-gray-500 mb-1">每人分配</div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() =>
                                updateMaterial(m.id, {
                                  allocatedPerPerson: Math.max(
                                    1,
                                    m.allocatedPerPerson - 1,
                                  ),
                                })
                              }
                              className="w-7 h-7 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-600 flex items-center justify-center transition-all"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <input
                              type="number"
                              min={1}
                              value={m.allocatedPerPerson}
                              onChange={(e) =>
                                updateMaterial(m.id, {
                                  allocatedPerPerson: Math.max(
                                    1,
                                    Number(e.target.value),
                                  ),
                                })
                              }
                              className="w-14 text-center px-2 py-1 rounded-lg border border-brand-200 bg-brand-50/50 text-sm font-semibold text-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-300"
                            />
                            <button
                              onClick={() =>
                                updateMaterial(m.id, {
                                  allocatedPerPerson: m.allocatedPerPerson + 1,
                                })
                              }
                              className="w-7 h-7 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-600 flex items-center justify-center transition-all"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="col-span-4 md:col-span-2">
                          <div className="text-xs text-gray-500 mb-1">
                            需求 / 缺口
                          </div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm font-bold text-gray-800">
                              {d.needed}
                              <span className="font-normal text-gray-400 ml-0.5">件</span>
                            </span>
                            {isShortage ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 text-xs font-bold animate-shake">
                                缺{d.shortage}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 text-xs font-bold">
                                <CheckCircle2 className="w-3 h-3" />
                                充足
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="col-span-3 md:col-span-2 flex items-center justify-between gap-2">
                          <div>
                            <div className="text-xs text-gray-500 mb-1">小计</div>
                            <div className="font-bold text-brand-600 text-sm md:text-base">
                              ¥{m.unitPrice * d.needed}
                            </div>
                          </div>
                          <button
                            onClick={() => removeMaterial(m.id)}
                            className="p-2 rounded-lg text-gray-400 hover:text-rose-500 hover:bg-rose-50 transition-all"
                            title="删除"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>

            <div className="p-4 md:p-6 bg-gradient-to-r from-brand-50 via-amber-50 to-yellow-50 border-t border-brand-100">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-500 to-orange-400 flex items-center justify-center text-white shadow-lg shadow-brand-500/30">
                    <Tag className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">材料总成本预估</div>
                    <div className="text-2xl md:text-3xl font-display font-bold text-brand-600">
                      ¥{totalCost.toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="text-right text-xs text-gray-500 space-y-0.5">
                  <div>共 {approved.length} 份材料包 × {materials.length} 项</div>
                  <div>人均材料成本 ¥{approved.length > 0 ? Math.round(totalCost / approved.length) : 0}</div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function StatBlock({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  color: 'brand' | 'emerald' | 'rose' | 'amber' | 'gray';
}) {
  const c = {
    brand: 'from-brand-500 to-orange-400 text-brand-50',
    emerald: 'from-emerald-400 to-green-500 text-white',
    rose: 'from-rose-400 to-red-500 text-white',
    amber: 'from-amber-400 to-yellow-500 text-white',
    gray: 'from-gray-300 to-gray-400 text-white',
  }[color];
  return (
    <div className="bg-white rounded-2xl shadow-card border border-cream-200 p-4 md:p-5 transition-all hover:shadow-hover">
      <div className="flex items-center gap-3">
        <div
          className={`w-10 h-10 md:w-11 md:h-11 rounded-xl bg-gradient-to-br ${c} flex items-center justify-center shadow-sm`}
        >
          <Icon className="w-5 h-5 text-white drop-shadow-sm" />
        </div>
        <div>
          <div className="text-xs md:text-sm text-gray-500">{label}</div>
          <div className="text-xl md:text-2xl font-bold text-gray-800 font-display">
            {value}
          </div>
        </div>
      </div>
    </div>
  );
}
