import React from 'react';
import { Shuffle, Plus, PlusCircle, Trash2, Repeat, Play, Pause, SkipForward, RotateCcw, BarChart3, Loader, Check } from 'lucide-react';

const SidebarLeft = ({
  isOpen,
  algo,
  setAlgo,
  inputData,
  setInputData,
  onRandomize,
  onGenerate,
  onTreeAdd,
  onTreeDelete,
  onTreeReverse,
  onStart,
  onPause,
  onStep,
  onReset,
  speed,
  setSpeed,
  stats,
  isRunning,
  isDone,
  category
}) => {
  return (
    <aside 
      id="leftPanel" 
      className={`w-72 shrink-0 border-r overflow-y-auto p-4 flex flex-col gap-4
                  fixed md:relative z-40 h-[calc(100%-3.5rem)] md:h-auto
                  transition-transform duration-300 animate-in animate-in-delay-1
                  ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                  bg-[var(--bg-color)] border-[var(--border-color)] text-[var(--text-color)]`}
    >
      <div className="panel-card rounded-xl p-3 sm:p-4 border border-[var(--border-color)] bg-[var(--surface-color)]">
        <label className="text-xs font-semibold uppercase tracking-wider opacity-60 mb-2 block">Algorithm</label>
        <select 
          value={algo}
          onChange={(e) => setAlgo(e.target.value)}
          className="w-full text-xs sm:text-sm font-medium rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 border outline-none cursor-pointer ctrl-btn bg-[var(--bg-color)] border-[var(--border-color)]"
        >
          <option>Bubble Sort</option>
          <option>Quick Sort</option>
          <option>Merge Sort</option>
          <option>Insertion Sort</option>
          <option>Selection Sort</option>
        </select>
      </div>

      <div className="panel-card rounded-xl p-3 sm:p-4 border border-[var(--border-color)] bg-[var(--surface-color)]">
        <label className="text-xs font-semibold uppercase tracking-wider opacity-60 mb-2 block">Input Data</label>
        <input 
          type="text" 
          value={inputData}
          onChange={(e) => setInputData(e.target.value)}
          placeholder="e.g. 5, 3, 8, 1, 9, 2, 7" 
          className="w-full text-xs sm:text-sm rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 border outline-none font-mono ctrl-btn bg-[var(--bg-color)] border-[var(--border-color)]"
        />
        <div className="grid grid-cols-2 gap-1 sm:gap-2 mt-2">
          <button 
            onClick={onRandomize}
            className="text-xs font-semibold rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 ctrl-btn flex items-center justify-center gap-1 bg-[var(--secondary-color)]/25 hover:bg-[var(--secondary-color)]/40"
          >
            <Shuffle className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
            <span className="hidden sm:inline">Randomize</span>
          </button>
          <button 
            onClick={onGenerate}
            className="text-xs font-semibold rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 ctrl-btn flex items-center justify-center gap-1 bg-[var(--secondary-color)]/25 hover:bg-[var(--secondary-color)]/40"
          >
            <Plus className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
            <span className="hidden sm:inline">Generate</span>
          </button>
        </div>
      </div>

      <div className="panel-card rounded-xl p-3 sm:p-4 border border-[var(--border-color)] bg-[var(--surface-color)]">
        <label className="text-xs font-semibold uppercase tracking-wider opacity-60 mb-2 block">Tree Operations</label>
        <div className={`${category === 'trees' ? 'tree-ops-visible' : 'tree-ops-hidden'} flex flex-col gap-1 sm:gap-2`}>
          <button 
            onClick={onTreeAdd}
            className="text-xs font-semibold rounded-lg px-2 sm:px-3 py-1.5 sm:py-2.5 ctrl-btn flex items-center justify-center gap-1 border border-[var(--border-color)]"
          >
            <PlusCircle className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
            <span className="hidden sm:inline">Add Node</span>
          </button>
          <button 
            onClick={onTreeDelete}
            className="text-xs font-semibold rounded-lg px-2 sm:px-3 py-1.5 sm:py-2.5 ctrl-btn flex items-center justify-center gap-1 border border-[var(--border-color)]"
          >
            <Trash2 className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
            <span className="hidden sm:inline">Delete</span>
          </button>
          <button 
            onClick={onTreeReverse}
            className="text-xs font-semibold rounded-lg px-2 sm:px-3 py-1.5 sm:py-2.5 ctrl-btn flex items-center justify-center gap-1 border border-[var(--border-color)]"
          >
            <Repeat className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
            <span className="hidden sm:inline">Reverse</span>
          </button>
        </div>
      </div>

      <div className="panel-card rounded-xl p-3 sm:p-4 border border-[var(--border-color)] bg-[var(--surface-color)]">
        <label className="text-xs font-semibold uppercase tracking-wider opacity-60 mb-2 block">Controls</label>
        <div className="grid grid-cols-2 gap-1 sm:gap-2">
          <button 
            onClick={onStart}
            disabled={isRunning || isDone}
            className={`ctrl-btn text-xs sm:text-sm font-semibold rounded-lg px-2 sm:px-3 py-2 sm:py-2.5 text-white flex items-center justify-center gap-1 bg-[var(--primary-color)] ${isRunning ? 'opacity-70' : ''}`}
          >
            {isRunning ? <Loader className="w-3 sm:w-3.5 h-3 sm:h-3.5 animate-spin" /> : (isDone ? <Check className="w-3 sm:w-3.5 h-3 sm:h-3.5" /> : <Play className="w-3 sm:w-3.5 h-3 sm:h-3.5" />)}
            <span className="hidden sm:inline">{isRunning ? 'Running' : (isDone ? 'Done' : 'Start')}</span>
          </button>
          <button 
            onClick={onPause}
            className="ctrl-btn text-xs sm:text-sm font-semibold rounded-lg px-2 sm:px-3 py-2 sm:py-2.5 border border-[var(--border-color)] flex items-center justify-center gap-1"
          >
            <Pause className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
            <span className="hidden sm:inline">Pause</span>
          </button>
          <button 
            onClick={onStep}
            className="ctrl-btn text-xs sm:text-sm font-semibold rounded-lg px-2 sm:px-3 py-2 sm:py-2.5 border border-[var(--border-color)] flex items-center justify-center gap-1"
          >
            <SkipForward className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
            <span className="hidden sm:inline">Step</span>
          </button>
          <button 
            onClick={onReset}
            className="ctrl-btn text-xs sm:text-sm font-semibold rounded-lg px-2 sm:px-3 py-2 sm:py-2.5 border border-[var(--border-color)] flex items-center justify-center gap-1"
          >
            <RotateCcw className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>
      </div>

      <div className="panel-card rounded-xl p-3 sm:p-4 border border-[var(--border-color)] bg-[var(--surface-color)]">
        <label className="text-xs font-semibold uppercase tracking-wider opacity-60 mb-2 block">
          Speed: <span className="font-mono">{speed}</span>%
        </label>
        <input 
          type="range" 
          min="1" 
          max="100" 
          value={speed}
          onChange={(e) => setSpeed(parseInt(e.target.value))}
          className="w-full speed-slider cursor-pointer" 
        />
      </div>

      <div className="panel-card rounded-xl p-3 sm:p-4 border border-[var(--border-color)] bg-[var(--surface-color)] mt-auto">
        <div className="flex items-center gap-2 mb-2">
          <BarChart3 className="w-4 h-4 opacity-60" />
          <span className="text-xs font-semibold uppercase tracking-wider opacity-60">Stats</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm">
          <div>
            <div className="font-mono font-bold text-base sm:text-lg">
              {stats.comparisons}
            </div>
            <div className="text-xs opacity-50">Comps</div>
          </div>
          <div>
            <div className="font-mono font-bold text-base sm:text-lg">
              {stats.swaps}
            </div>
            <div className="text-xs opacity-50">Swaps</div>
          </div>
          <div>
            <div className="font-mono font-bold text-base sm:text-lg">
              {stats.steps}
            </div>
            <div className="text-xs opacity-50">Steps</div>
          </div>
          <div>
            <div className="font-mono font-bold text-base sm:text-lg">
              {stats.time}ms
            </div>
            <div className="text-xs opacity-50">Time</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SidebarLeft;
