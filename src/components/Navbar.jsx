import React from 'react';
import { Menu, Moon, Sun, Info } from 'lucide-react';

const Navbar = ({ 
  isDark, 
  toggleTheme, 
  toggleLeftPanel, 
  toggleRightPanel, 
  category, 
  setCategory 
}) => {
  return (
    <nav id="navbar" className="flex items-center justify-between px-2 sm:px-4 md:px-6 h-12 sm:h-14 border-b shrink-0 animate-in gap-2 bg-[var(--surface-color)] border-[var(--border-color)]" style={{ zIndex: 50 }}>
      <div className="flex items-center gap-1 sm:gap-3 min-w-0">
        <button 
          onClick={toggleLeftPanel}
          className="md:hidden p-1 sm:p-1.5 rounded-lg ctrl-btn flex-shrink-0 text-[var(--text-color)] border-[var(--border-color)]"
        >
          <Menu className="w-4 sm:w-5 h-4 sm:h-5" />
        </button>
        <div className="flex items-center gap-1 sm:gap-2 min-w-0">
          <div className="w-7 sm:w-8 h-7 sm:h-8 rounded-lg flex items-center justify-center font-mono font-bold text-white text-xs sm:text-sm flex-shrink-0 bg-[var(--primary-color)]">
            ⟨/⟩
          </div>
          <h1 className="text-base sm:text-lg font-bold tracking-tight hidden sm:block truncate text-[var(--text-color)]">
            DSA Visualizer
          </h1>
        </div>
      </div>
      
      <div className="flex items-center gap-1 sm:gap-2 md:gap-3 flex-shrink-0">
        <select 
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="text-xs sm:text-sm font-medium rounded-lg px-2 sm:px-3 py-1 sm:py-1.5 border outline-none cursor-pointer ctrl-btn bg-[var(--bg-color)] border-[var(--border-color)] text-[var(--text-color)]"
        >
          <option value="sorting">Sorting</option>
          <option value="trees">Trees</option>
          <option value="graphs">Graphs</option>
        </select>
        
        <button 
          onClick={toggleTheme}
          className="p-1.5 sm:p-2 rounded-lg ctrl-btn text-[var(--text-color)] border-[var(--border-color)]"
          aria-label="Toggle theme"
        >
          {isDark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>
        
        <button 
          onClick={toggleRightPanel}
          className="md:hidden p-1.5 sm:p-2 rounded-lg ctrl-btn text-[var(--text-color)] border-[var(--border-color)]"
          aria-label="Toggle info"
        >
          <Info className="w-4 h-4" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
