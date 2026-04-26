import React from 'react';
import { MessageSquare, Clock, Code2, Lightbulb } from 'lucide-react';
import { ALGORITHMS } from '../constants/algorithms';

const SidebarRight = ({ isOpen, currentStep, totalSteps, stepExplanation, algo }) => {
  const algoData = ALGORITHMS[algo] || ALGORITHMS['Bubble Sort'];

  return (
    <aside 
      id="rightPanel" 
      className={`w-72 shrink-0 border-l overflow-y-auto p-4 flex flex-col gap-4
                  fixed md:relative right-0 z-40 h-[calc(100%-3.5rem)] md:h-auto
                  transition-transform duration-300 animate-in animate-in-delay-3
                  ${isOpen ? 'translate-x-0' : 'translate-x-full md:translate-x-0'}
                  bg-[var(--bg-color)] border-[var(--border-color)] text-[var(--text-color)]`}
    >
      <div className="panel-card rounded-xl p-4 border border-[var(--border-color)] bg-[var(--surface-color)]">
        <div className="flex items-center gap-2 mb-3">
          <MessageSquare className="w-4 h-4 opacity-60" />
          <span className="text-sm font-bold">Current Step</span>
        </div>
        <div 
          className="text-sm leading-relaxed opacity-75"
          dangerouslySetInnerHTML={{ __html: stepExplanation }}
        />
        <div className="mt-3 text-xs font-mono opacity-40">
          Step {currentStep} of {totalSteps}
        </div>
      </div>

      <div className="panel-card rounded-xl p-4 border border-[var(--border-color)] bg-[var(--surface-color)]">
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-4 h-4 opacity-60" />
          <span className="text-sm font-bold">Complexity</span>
        </div>
        <div className="space-y-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider opacity-50 mb-1">Time</div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono font-bold text-base">{algoData.time}</span>
              <span className="text-xs opacity-40">average / worst</span>
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider opacity-50 mb-1">Space</div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono font-bold text-base">{algoData.space}</span>
              <span className="text-xs opacity-40">auxiliary</span>
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider opacity-50 mb-1">Best Case</div>
            <div className="font-mono font-bold text-base">{algoData.best}</div>
          </div>
        </div>
      </div>

      <div className="panel-card rounded-xl p-4 border border-[var(--border-color)] bg-[var(--surface-color)]">
        <div className="flex items-center gap-2 mb-3">
          <Code2 className="w-4 h-4 opacity-60" />
          <span className="text-sm font-bold">Pseudocode</span>
        </div>
        <pre className="text-xs font-mono leading-relaxed opacity-70 whitespace-pre-wrap">
          {algoData.pseudocode}
        </pre>
      </div>

      <div className="panel-card rounded-xl p-4 border border-[var(--border-color)] bg-[var(--surface-color)]">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb className="w-4 h-4 opacity-60" />
          <span className="text-sm font-bold">Legend</span>
        </div>
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ background: '#818cf8' }}></div>
            <span className="opacity-70">Default</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ background: '#fbbf24' }}></div>
            <span className="opacity-70">Comparing</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ background: '#f87171' }}></div>
            <span className="opacity-70">Swapping</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ background: '#34d399' }}></div>
            <span className="opacity-70">Sorted</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SidebarRight;
