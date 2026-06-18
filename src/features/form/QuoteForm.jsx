
export function QuoteForm({quote, gutters, fascias, bedrooms, updateFields}){

const fourWeekPrice = (bedrooms * 10)
const sixWeekPrice = (bedrooms * 12)
const eightWeekPrice = (bedrooms * 16)
const oneOffPrice = (bedrooms * 20)

    return(
        <div className="form-step-wrapper">
            <fieldset>
                <legend>Your Quote:</legend>
                <ul className="property-radio">
                    <li>
                        <input type="radio" id="4weeks" name="quote" required value={`4 Weeks - £${fourWeekPrice}`} onChange={e => updateFields({quote: e.target.value})}/>
                        <label for="detatched"><span>4 Weeks - £{fourWeekPrice}</span></label>
                    </li>
                    <li>
                        <input type="radio" id="6weeks" name="quote" value={`6 Weeks - £${sixWeekPrice}`} onChange={e => updateFields({quote: e.target.value})}/>
                        <label for="semidetatched"><span>6 Weeks - £{sixWeekPrice}</span></label>
                    </li>
                    <li>
                        <input type="radio" id="8weeks" name="quote" value={`8 Weeks - £${eightWeekPrice}`} onChange={e => updateFields({quote: e.target.value})}/>
                        <label for="terraced"><span>8 Weeks - £{eightWeekPrice}</span></label>
                    </li>
                    <li>
                        <input type="radio" id="oneoff" name="quote" value={`One Off - £${oneOffPrice}`} onChange={e => updateFields({quote: e.target.value})}/>
                        <label for="flat"><span>One-off - £{oneOffPrice}</span></label>
                    </li>
                </ul>
            </fieldset>
            <fieldset>
                <legend>Would you like any one-off additional services?</legend>
                <div>
                    <input type="checkbox" id="gutters" name="extras" value={`yes - ${oneOffPrice}`} onChange={e => updateFields({gutters: e.target.value})}/>
                    <label for="gutters">Gutter Cleaning - £{oneOffPrice}</label>
                </div>
                <div>
                    <input type="checkbox" id="fascias" name="extras" value={`yes - ${oneOffPrice}`} onChange={e => updateFields({fascias: e.target.value})}/>
                    <label for="fascias">Fascia Cleaning - £{oneOffPrice}</label>
                </div>
            </fieldset>
        </div>
    )
}