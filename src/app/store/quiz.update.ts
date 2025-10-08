import { PartialStateUpdater } from "@ngrx/signals";
import { QuizSlide } from "./quiz.slide";


export function addAnswer(index:number):PartialStateUpdater<QuizSlide> {
    return state =>(
        {answers: [...state.answers,index]}
    );
}

export function reset():PartialStateUpdater<QuizSlide>{
    return _ =>({
        answers: []
    });
}