import { Check, FileSpreadsheet, Users2, Package, Send, Archive } from 'lucide-react';
import { useAppStore } from '@/store/appStore';

const STEPS = [
  { id: 1, title: '导入报名', sub: 'Import', icon: FileSpreadsheet },
  { id: 2, title: '校验资格', sub: 'Verify', icon: Users2 },
  { id: 3, title: '分配材料', sub: 'Material', icon: Package },
  { id: 4, title: '发送通知', sub: 'Notify', icon: Send },
  { id: 5, title: '归档复盘', sub: 'Archive', icon: Archive },
];

export default function ProgressBar() {
  const { currentStep, setStep, enrollees } = useAppStore();

  const maxReachable = enrollees.length > 0 ? 5 : 1;

  return (
    <div className="w-full bg-white/80 backdrop-blur-sm border-b border-brand-100 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-2 md:gap-4">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;
            const isReachable = step.id <= maxReachable;
            const isClickable = isReachable || step.id <= currentStep;

            return (
              <div key={step.id} className="flex items-center flex-1">
                <button
                  type="button"
                  disabled={!isClickable}
                  onClick={() => isClickable && setStep(step.id)}
                  className={`flex flex-col items-center gap-1.5 group transition-all duration-300 ${
                    isClickable ? 'cursor-pointer' : 'cursor-not-allowed opacity-40'
                  }`}
                >
                  <div
                    className={`relative w-11 h-11 md:w-12 md:h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${
                      isCompleted
                        ? 'bg-status-approved text-white shadow-lg shadow-status-approved/30'
                        : isActive
                        ? 'bg-brand-500 text-white shadow-xl shadow-brand-500/30 scale-110 ring-4 ring-brand-100'
                        : 'bg-cream-100 text-brand-400 group-hover:bg-brand-50'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="w-5 h-5 md:w-6 md:h-6 stroke-[3]" />
                    ) : (
                      <Icon className="w-5 h-5 md:w-6 md:h-6" strokeWidth={2} />
                    )}
                    {isActive && (
                      <span className="absolute -inset-1 rounded-2xl border-2 border-brand-300 animate-ping opacity-40" />
                    )}
                  </div>
                  <div className="flex flex-col items-center leading-tight">
                    <span
                      className={`text-xs md:text-sm font-semibold transition-colors ${
                        isActive ? 'text-brand-600' : isCompleted ? 'text-status-approved' : 'text-gray-500'
                      }`}
                    >
                      步骤{step.id}
                    </span>
                    <span
                      className={`text-xs md:text-sm font-bold whitespace-nowrap ${
                        isActive ? 'text-brand-700' : isCompleted ? 'text-gray-700' : 'text-gray-400'
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                </button>

                {idx < STEPS.length - 1 && (
                  <div className="flex-1 h-0.5 mx-1 md:mx-2 rounded-full overflow-hidden bg-cream-200">
                    <div
                      className={`h-full bg-gradient-to-r from-brand-400 to-brand-500 transition-all duration-500 ${
                        currentStep > step.id ? 'w-full' : 'w-0'
                      }`}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
