import { getState, patchState, signalStore, withComputed, withHooks, withMethods, withState } from "@ngrx/signals";
import { initialQuiz, QuizSlide } from "./quiz.slide";
import { computed, effect } from "@angular/core";
import { addAnswer, reset } from "./quiz.update";
import { getCorrectAnswer } from "./quiz.helper";

export const QuizStore = signalStore(
    {providedIn:'root'},
    withState(initialQuiz),
    withComputed((store)=>{
        const currentQuestionIndex = computed(()=>store.answers().length);
        const isDone =  computed(()=>store.answers().length === store.questions().length);
        const currentQuestion = computed(()=>store.questions()[currentQuestionIndex()]);
        const questionCount = computed(()=>store.questions().length);
        const correctAnswer = computed(()=>getCorrectAnswer(store.answers(),store.questions()));
        return{
            currentQuestionIndex,
            isDone,
            currentQuestion,
            questionCount,
            correctAnswer,
        }
    }),
    withMethods(store =>({
        addAnswer: (index: number)=>patchState(store,addAnswer(index)),
        reset: ()=>patchState(store,reset()),
    })),
    withHooks(store=>({
        onInit: ()=>{
            const dataJson = localStorage.getItem('quiz');
            if(dataJson){
                const state = JSON.parse(dataJson) as QuizSlide;
                patchState(store,state);
            }

            effect(()=>{
                const state = getState(store);
                const stateJson = JSON.stringify(state);
                localStorage.setItem('quiz',stateJson);
            })
        }
    }))
);