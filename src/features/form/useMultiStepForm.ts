import type { number } from "astro:schema";
import { useState, type ReactElement } from "react";

export function useMultiStepForm(steps: ReactElement[]){

    const [currentStepIndex, setCurrentStepIndex] = useState(0)

    function nextStep() {
        setCurrentStepIndex(i => {

            if(i >= steps.length - 1){return i}
            return i + 1
        })
        
    }

    function prevStep() {
        
        setCurrentStepIndex((i) => {

            if(i <= 0){return i}
            else{return i - 1}
        })
    }

    function goToStep(index: number){
        setCurrentStepIndex(index)
    }

    return{
        currentStepIndex,
        step: steps[currentStepIndex],
        nextStep,
        prevStep,
        goToStep,
        steps,
        isNotFirstStep: currentStepIndex !== 0,
        isLastStep: currentStepIndex === steps.length - 1
    }
}