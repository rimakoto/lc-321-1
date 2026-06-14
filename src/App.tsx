import { useEffect, useState } from 'react';
import ProgressBar from '@/components/ProgressBar';
import StepImport from '@/pages/StepImport';
import StepVerify from '@/pages/StepVerify';
import StepMaterial from '@/pages/StepMaterial';
import StepNotify from '@/pages/StepNotify';
import StepArchive from '@/pages/StepArchive';
import { useAppStore } from '@/store/appStore';
import { Brush, History, X } from 'lucide-react';

const STEP_COMPONENTS = [StepImport, StepVerify, StepMaterial, StepNotify, StepArchive];

export default function App() {
  const { currentStep, enrollees, hasDraft, loadDraft, clearDraft, setStep, lastSavedAt } =
    useAppStore();
  const [showDraftModal, setShowDraftModal] = useState(false);
  const StepComp = STEP_COMPONENTS[currentStep - 1] ?? StepImport;

  useEffect(() => {
    if (hasDraft() && enrollees.length === 0) {
      setShowDraftModal(true);
    }
  }, []);

  const handleRestore = () => {
    const ok = loadDraft();
    if (ok) {
      setShowDraftModal(false);
      const { currentStep: s } = useAppStore.getState();
      setStep(s);
    }
  };

  const handleDiscard = () => {
    clearDraft();
    setShowDraftModal(false);
  };

  return (
    <div className="min-h-screen">
      <header className="max-w-7xl mx-auto px-6 pt-5 md:pt-7 pb-3">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br from-brand-500 via-orange-400 to-amber-400 flex items-center justify-center text-white shadow-lg shadow-brand-500/30">
              <Brush className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2.2} />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-display font-bold text-gray-900 leading-tight">
                周末手作课 · 报名审核向导
              </h1>
              <p className="text-xs md:text-sm text-gray-500">
                亲子活动工作室运营工作台 · 导入 → 校验 → 分配 → 通知 → 归档
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {lastSavedAt && (
              <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/70 backdrop-blur border border-brand-100 text-xs text-brand-700">
                <History className="w-3.5 h-3.5" />
                已保存 {lastSavedAt.slice(5, 16)}
              </div>
            )}
          </div>
        </div>
      </header>

      <ProgressBar />

      <main className="max-w-7xl mx-auto px-6 py-6 md:py-8 pb-20">
        <StepComp />
      </main>

      <footer className="max-w-7xl mx-auto px-6 pb-8 text-center text-xs text-gray-400">
        © 小手造坊 · 本向导数据仅保存在本地浏览器中
      </footer>

      {showDraftModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 md:p-7 animate-slide-up">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-brand-100 flex items-center justify-center">
                  <History className="w-6 h-6 text-brand-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">发现未完成草稿</h3>
                  <p className="text-xs text-gray-500 mt-0.5">上次操作于 {lastSavedAt ?? '本地'}</p>
                </div>
              </div>
              <button
                onClick={handleDiscard}
                className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed mb-5">
              检测到您之前有一次未完成的审核流程，是否恢复上次进度继续操作？恢复后所有名单、规则、材料与通知配置都会完整恢复。
            </p>
            <div className="flex items-center gap-3">
              <button
                onClick={handleDiscard}
                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-gray-600 text-sm font-medium hover:bg-gray-50 transition-all"
              >
                放弃草稿，重新开始
              </button>
              <button
                onClick={handleRestore}
                className="flex-1 px-4 py-3 rounded-xl bg-gradient-to-r from-brand-500 to-orange-400 hover:from-brand-600 hover:to-orange-500 text-white text-sm font-semibold shadow-lg shadow-brand-500/30 transition-all active:scale-[0.98] flex items-center justify-center gap-1.5"
              >
                恢复上次进度
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
