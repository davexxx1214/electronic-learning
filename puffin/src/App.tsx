import React from 'react';
import { useAppStore } from '@/store/useAppStore';
import { HomeLabHub } from '@/components/workspace/HomeLabHub';
import { LabWorkbench } from '@/components/workspace/LabWorkbench';

export const App: React.FC = () => {
  const activeLabId = useAppStore((s) => s.activeLabId);
  return activeLabId ? <LabWorkbench /> : <HomeLabHub />;
};

export default App;
