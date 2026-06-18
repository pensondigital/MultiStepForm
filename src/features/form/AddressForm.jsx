
export function AddressForm({house, postcode, bedrooms, propertyType, updateFields}){
    return(
        <div className="form-step-wrapper">
            <label for="housenumber">House Number/Name</label>
            <input type="text" name="housenumber" required value={house} onChange={e => updateFields({house: e.target.value})}/>
            <label for="postcode">Postcode</label>
            <input type="text" name="postcode" required value={postcode} onChange={e => updateFields({postcode: e.target.value})}/>
            <label for="bedrooms">How many bedrooms?</label>
            <input type="number" required value={bedrooms} onChange={e => updateFields({bedrooms: e.target.value})}/>
            <fieldset>
                <legend>Property Type:</legend>
                <ul className="property-radio">
                    <li>
                        <input type="radio" id="detatched" name="property" required value={"Detatched"} checked={propertyType==="Detatched"} onChange={e => updateFields({propertyType: "Detatched"})}/>
                        <label for="detatched"><span>Detatched</span></label>
                    </li>
                    <li>
                        <input type="radio" id="semidetatched" name="property" value={"Semi-Detatched"} checked={propertyType==="Semi-Detatched"} onChange={e => updateFields({propertyType: "Semi-Detatched"})}/>
                        <label for="semidetatched"><span>Semi-Detatched</span></label>
                    </li>
                    <li>
                        <input type="radio" id="terraced" name="property" value={"Terraced"} checked={propertyType==="Terraced"} onChange={e => updateFields({propertyType: "Terraced"})}/>
                        <label for="terraced"><span>Terraced</span></label>
                    </li>
                    <li>
                        <input type="radio" id="flat" name="property" value={"Flat"} checked={propertyType==="Flat"} onChange={e => updateFields({propertyType: "Flat"})}/>
                        <label for="flat"><span>Flat</span></label>
                    </li>
                </ul>
            </fieldset>
        </div>
    )
}