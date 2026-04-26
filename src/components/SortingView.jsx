import React from 'react';

const SortingView = ({ data, comparingIdx, sortedIdx, swappingIdx }) => {
  const maxVal = Math.max(...data, 1);

  return (
    <div id="barsView" className="flex-1 flex items-end justify-center gap-1.5 sm:gap-2 px-4 pb-6 pt-2 h-full">
      {data.map((val, i) => {
        const pct = (val / maxVal) * 85;
        let color = 'var(--primary-color)';
        if (sortedIdx.includes(i)) color = '#34d399';
        else if (comparingIdx.includes(i)) color = '#fbbf24';
        else if (swappingIdx.includes(i)) color = '#f87171';

        return (
          <div
            key={i}
            className="bar-item rounded-t-lg flex flex-col items-center justify-end cursor-pointer relative"
            style={{
              width: `${Math.max(100 / data.length - 1, 3)}%`,
              height: `${pct}%`,
              maxWidth: '60px',
              background: `linear-gradient(to top, ${color}dd, ${color})`,
              boxShadow: `0 0 12px ${color}44`
            }}
          >
            <span className="text-xs font-mono font-bold absolute -top-5 opacity-80 text-[var(--text-color)]">
              {val}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export default SortingView;
