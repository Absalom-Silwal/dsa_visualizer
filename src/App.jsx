import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import SidebarLeft from './components/SidebarLeft';
import SidebarRight from './components/SidebarRight';
import VizArea from './components/VizArea';
import ArrayDisplay from './components/ArrayDisplay';

const App = () => {
  // --- UI State ---
  const [isDark, setIsDark] = useState(true);
  const [isLeftPanelOpen, setIsLeftPanelOpen] = useState(false);
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);
  const [category, setCategory] = useState('sorting');
  const [view, setView] = useState('bars');
  const [algo, setAlgo] = useState('Bubble Sort');
  const [speed, setSpeed] = useState(50);
  
  // --- Data State ---
  const [data, setData] = useState([38, 72, 15, 91, 43, 67, 24, 85, 56, 10, 78, 33]);
  const [inputData, setInputData] = useState('');
  const [treeData, setTreeData] = useState([50, 30, 70, 20, 40, 60, 80]);
  
  // --- Visualization State ---
  const [comparingIdx, setComparingIdx] = useState([3, 4]);
  const [sortedIdx, setSortedIdx] = useState([10, 11]);
  const [swappingIdx, setSwappingIdx] = useState([]);
  const [stats, setStats] = useState({
    comparisons: 0,
    swaps: 0,
    steps: 0,
    time: 0
  });
  const [currentStep, setCurrentStep] = useState(0);
  const [totalSteps] = useState(28);
  const [stepExplanation, setStepExplanation] = useState('Comparing elements at index <span class="font-mono font-semibold">3</span> and <span class="font-mono font-semibold">4</span>. Since <span class="font-mono font-semibold">8 > 2</span>, we swap them.');
  
  // --- Simulation Control ---
  const [isRunning, setIsRunning] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const timerRef = useRef(null);

  // --- Theme Application ---
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  // --- Sync category and view ---
  useEffect(() => {
    const map = { sorting: 'bars', trees: 'nodes', graphs: 'graph' };
    setView(map[category] || 'bars');
  }, [category]);

  // --- Actions ---
  const handleRandomize = () => {
    const newData = Array.from({ length: 12 }, () => Math.floor(Math.random() * 90) + 10);
    setData(newData);
    handleReset();
  };

  const handleGenerate = () => {
    if (inputData.trim()) {
      const parsed = inputData.split(',').map(x => parseInt(x.trim())).filter(x => !isNaN(x));
      if (parsed.length > 0) {
        setData(parsed);
        handleReset();
      }
    }
  };

  const handleTreeAdd = () => {
    const newVal = Math.floor(Math.random() * 100) + 1;
    setTreeData([...treeData, newVal]);
  };

  const handleTreeDelete = () => {
    if (treeData.length > 1) {
      setTreeData(treeData.slice(0, -1));
    }
  };

  const handleTreeReverse = () => {
    setTreeData([...treeData].reverse());
  };

  const handleStart = () => {
    setIsRunning(true);
    let step = currentStep;
    
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      step++;
      setStats(prev => ({
        comparisons: step * 3,
        swaps: Math.floor(step * 1.2),
        steps: step,
        time: step * 12
      }));
      setCurrentStep(step);
      
      if (step >= totalSteps) {
        clearInterval(timerRef.current);
        setIsRunning(false);
        setIsDone(true);
      }
    }, (101 - speed) * 5);
  };

  const handlePause = () => {
    setIsRunning(false);
    clearInterval(timerRef.current);
  };

  const handleStep = () => {
    if (currentStep < totalSteps) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      setStats(prev => ({
        comparisons: nextStep * 3,
        swaps: Math.floor(nextStep * 1.2),
        steps: nextStep,
        time: nextStep * 12
      }));
      if (nextStep >= totalSteps) {
        setIsDone(true);
      }
    }
  };

  const handleReset = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    setIsDone(false);
    setCurrentStep(0);
    setStats({ comparisons: 0, swaps: 0, steps: 0, time: 0 });
    setComparingIdx([]);
    setSortedIdx([]);
    setSwappingIdx([]);
  };

  return (
    <div id="app" className="h-full flex flex-col overflow-hidden transition-colors duration-300 font-display bg-[var(--bg-color)] text-[var(--text-color)]">
      <Navbar 
        isDark={isDark} 
        toggleTheme={() => setIsDark(!isDark)}
        toggleLeftPanel={() => setIsLeftPanelOpen(!isLeftPanelOpen)}
        toggleRightPanel={() => setIsRightPanelOpen(!isRightPanelOpen)}
        category={category}
        setCategory={setCategory}
      />

      <div className="flex flex-1 overflow-hidden relative">
        {(isLeftPanelOpen || isRightPanelOpen) && (
          <div 
            id="mobileOverlay" 
            className="mobile-overlay fixed inset-0 bg-black/50 z-30 opacity-100 visible md:hidden"
            onClick={() => {
              setIsLeftPanelOpen(false);
              setIsRightPanelOpen(false);
            }}
          ></div>
        )}

        <SidebarLeft 
          isOpen={isLeftPanelOpen}
          algo={algo}
          setAlgo={setAlgo}
          inputData={inputData}
          setInputData={setInputData}
          onRandomize={handleRandomize}
          onGenerate={handleGenerate}
          onTreeAdd={handleTreeAdd}
          onTreeDelete={handleTreeDelete}
          onTreeReverse={handleTreeReverse}
          onStart={handleStart}
          onPause={handlePause}
          onStep={handleStep}
          onReset={handleReset}
          speed={speed}
          setSpeed={setSpeed}
          stats={stats}
          isRunning={isRunning}
          isDone={isDone}
          category={category}
        />

        <div className="flex-1 flex flex-col overflow-hidden">
          <VizArea 
            view={view}
            setView={setView}
            data={data}
            treeData={treeData}
            comparingIdx={comparingIdx}
            sortedIdx={sortedIdx}
            swappingIdx={swappingIdx}
          />
          {view === 'bars' && (
            <ArrayDisplay 
              data={data}
              comparingIdx={comparingIdx}
              sortedIdx={sortedIdx}
            />
          )}
        </div>

        <SidebarRight 
          isOpen={isRightPanelOpen}
          currentStep={currentStep}
          totalSteps={totalSteps}
          stepExplanation={stepExplanation}
          algo={algo}
        />
      </div>
    </div>
  );
};

export default App;
