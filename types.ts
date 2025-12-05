import React from 'react';

export enum QuestionCategory {
  SCIENTIFIC = "الاستدلال العلمي والميكانيكي",
  MATHEMATICAL = "الاستدلال الرياضي والمكاني",
  LINGUISTIC = "الاستدلال اللغوي وفهم المقروء",
  FLEXIBILITY = "المرونة العقلية"
}

export enum Difficulty {
  EASY = "سهل",
  MEDIUM = "متوسط",
  HARD = "صعب"
}

export interface Explanation {
  scenario1_simple: string;
  scenario2_advanced: string;
  scenario3_visual: string; // Often metaphoric or visual
}

export interface Question {
  id: number;
  text: string;
  category: QuestionCategory;
  difficulty: Difficulty;
  choices: string[];
  correctIndex: number; // 0-3
  explanations: Explanation;
  eliminationHint: string; // "Fast Elimination" technique
  visualHint?: string; // Optional image URL
}

export interface UserState {
  name: string;
  grade: string;
  points: number;
  completedQuestions: number[];
  mistakes: number[]; // IDs of questions answered incorrectly
  streak: number;
  themeColor: string; // Hex color code
}

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface LibraryResource {
  id: string;
  type: 'pdf' | 'video' | 'image' | 'doc';
  title: string;
  content: string; // HTML/Markdown like content for the modal
  color: string;
}