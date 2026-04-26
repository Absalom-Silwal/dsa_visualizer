import React from 'react';
import { BarChart2, GitBranch, Share2 } from 'lucide-react';
import SortingView from './SortingView';
import TreeView from './TreeView';
import GraphView from './GraphView';

const VizArea = ({ 
  view, 
  setView, 
  data, 
  treeData,
  comparingIdx, 
  sortedIdx, 
  swappingIdx 
}) => {
  return (
    <main id="vizArea" className="flex-1 overflow-auto flex flex-col animate-in animate-in-delay-2 bg-[var(--bg-color)]">
      <div className="flex items-center gap-1 px-4 pt-3 pb-1">
        <button 
          onClick={() => setView('bars')}
          className={`viz-tab text-xs font-semibold px-3 py-1.5 rounded-full ctrl-btn flex items-center gap-1
            ${view === 'bars' ? 'active-tab bg-[var(--primary-color)]/15 text-[var(--primary-color)]' : 'text-[var(--text-color)]/50'}`}
        >
          <BarChart2 className="w-3.5 h-3.5" />
          Bars
        </button>
        <button 
          onClick={() => setView('nodes')}
          className={`viz-tab text-xs font-semibold px-3 py-1.5 rounded-full ctrl-btn flex items-center gap-1
            ${view === 'nodes' ? 'active-tab bg-[var(--primary-color)]/15 text-[var(--primary-color)]' : 'text-[var(--text-color)]/50'}`}
        >
          <GitBranch className="w-3.5 h-3.5" />
          Tree
        </button>
        <button 
          onClick={() => setView('graph')}
          className={`viz-tab text-xs font-semibold px-3 py-1.5 rounded-full ctrl-btn flex items-center gap-1
            ${view === 'graph' ? 'active-tab bg-[var(--primary-color)]/15 text-[var(--primary-color)]' : 'text-[var(--text-color)]/50'}`}
        >
          <Share2 className="w-3.5 h-3.5" />
          Graph
        </button>
      </div>

      <div className="flex-1 relative overflow-hidden">
        {view === 'bars' && (
          <SortingView 
            data={data} 
            comparingIdx={comparingIdx} 
            sortedIdx={sortedIdx} 
            swappingIdx={swappingIdx} 
          />
        )}
        {view === 'nodes' && <TreeView data={treeData} />}
        {view === 'graph' && <GraphView />}
      </div>
    </main>
  );
};

export default VizArea;
