import { create } from 'zustand';

type QuestionType = 'text' | 'radio' | 'checkbox' | 'scale';

interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options?: string[];
  required: boolean;
  order: number;
}

interface SurveyStore {
  title: string;
  description: string;
  questions: Question[];
  setTitle: (title: string) => void;
  setDescription: (description: string) => void;
  addQuestion: (question: Question) => void;
  removeQuestion: (id: string) => void;
  updateQuestion: (id: string, question: Partial<Question>) => void;
  reset: () => void;
}

export const useSurveyStore = create<SurveyStore>((set) => ({
  title: '',
  description: '',
  questions: [],
  setTitle: (title) => set({ title }),
  setDescription: (description) => set({ description }),
  addQuestion: (question) => set((state) => ({ 
    questions: [...state.questions, question] 
  })),
  removeQuestion: (id) => set((state) => ({
    questions: state.questions.filter(q => q.id !== id)
  })),
  updateQuestion: (id, updates) => set((state) => ({
    questions: state.questions.map(q => 
      q.id === id ? { ...q, ...updates } : q
    )
  })),
  reset: () => set({ title: '', description: '', questions: [] })
}));