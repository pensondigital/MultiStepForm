import "./form.css"
import { useMultiStepForm } from "./useMultiStepForm"
import { IdentityForm } from "./IdentityForm"
import { AddressForm } from "./AddressForm"
import { QuoteForm } from "./QuoteForm"
import { useState } from "react"




export default function FormWrapper(){ 
    
const INITIAL_DATA = {
    firstName: "",
    lastName: "",
    email: "",
    number: "",
    house: "",
    postcode: "",
    bedrooms: 0,
    propertyType: "",
    quote: "",
    gutters: null,
    fascias: null
}

const [data, setData] = useState(INITIAL_DATA)

function updateFields(fields){
    setData(prev => {
        return{...prev, ...fields
        }
    })
}

const { steps, currentStepIndex, step, isNotFirstStep, isLastStep, nextStep, prevStep } = useMultiStepForm([
    <IdentityForm {...data} updateFields={updateFields} />,
    <AddressForm {...data} updateFields={updateFields}/>,
    <QuoteForm {...data} updateFields={updateFields}/>
])

function handleClick(){
    console.log('click!')
}



function onSubmit(e){
    e.preventDefault()
    console.log(data)
    if(!isLastStep){return nextStep()}
    alert(`Form Submitted:
            Name: ${data.firstName} ${data.lastName}
            Quote: ${data.quote}
            `)
}

    return(
        <div className="form-container">
            <form onSubmit={onSubmit}>
                <div className="step-wrapper">
                    <p>{currentStepIndex + 1}/{steps.length}</p>
                </div>
                {step}
                <div className="button-container">
                    { isNotFirstStep && <button type="button" onClick={prevStep}>Previous</button>}
                    <button type="submit">{isLastStep ? "Finish": "Next"}</button>
                </div>
            </form>
        </div>
    )
}
