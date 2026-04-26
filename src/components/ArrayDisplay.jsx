import React from 'react';

const ArrayDisplay = ({ data, comparingIdx, sortedIdx }) => {
  return (
    <div id="arrayDisplay" className="px-4 pb-3 flex items-center justify-center gap-1 flex-wrap bg-[var(--bg-color)]">
      {data.map((val, i) => {
        let bg = 'var(--surface-color)';
        if (comparingIdx.includes(i)) bg = '#fbbf2444';
        else if (sortedIdx.includes(i)) bg = '#34d39944';

        return (
          <span 
            key={i}
            className="font-mono text-xs px-2 py-1 rounded border border-[var(--border-color)] text-[var(--text-color)]"
            style={{ backgroundColor: bg }}
          >
            {val}
          </span>
        );
      })}
    </div>
  );
};

export default ArrayDisplay;
