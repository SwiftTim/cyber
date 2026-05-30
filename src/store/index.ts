import { create } from 'zustand';
import type { AppState, LearningContent } from '../types';

export const useAppStore = create<AppState>((set) => ({
    activeSection: 'hero',
    selectedTactic: null,
    selectedAttackCategory: null,
    selectedVulnerabilityCategory: null,
    selectedThreatActor: null,
    selectedChainStage: null,
    learningPanelOpen: false,
    learningContent: null,
    sidebarOpen: false,

    setActiveSection: (section) => set({ activeSection: section }),
    setSelectedTactic: (id) => set({ selectedTactic: id }),
    setSelectedAttackCategory: (id) => set({ selectedAttackCategory: id }),
    setSelectedVulnerabilityCategory: (id) => set({ selectedVulnerabilityCategory: id }),
    setSelectedThreatActor: (id) => set({ selectedThreatActor: id }),
    setSelectedChainStage: (id) => set({ selectedChainStage: id }),
    openLearningPanel: (content: LearningContent) =>
        set({ learningPanelOpen: true, learningContent: content }),
    closeLearningPanel: () =>
        set({ learningPanelOpen: false, learningContent: null }),
    setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
