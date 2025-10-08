import { QUESTIONS } from "../data/questions";
import { Question } from "../models/question.model";

export interface QuizSlide{
    readonly questions: Question[];
    readonly answers: number[];
}

export const initialQuiz: QuizSlide = {
    questions: QUESTIONS,
    answers: []
}