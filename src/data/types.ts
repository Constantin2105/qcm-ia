export interface Question {
  id: number;
  text: string;
  options: { id: string; text: string }[];
  correct: string;
}

export interface QCM {
  id: string;
  title: string;
  totalQuestions: number;
  questions: Question[];
}
