
export function IdentityForm({firstName, lastName, email, number, updateFields}){


    return(
        <div className="form-step-wrapper">
            <label for="forename">First Name</label>
            <input type="text" name="forename" required value={firstName} onChange={e => updateFields({firstName: e.target.value})}/>
            <label for="surname">Surname</label>
            <input type="text" name="surname" required value={lastName} onChange={e => updateFields({lastName: e.target.value})}/>
            <label for="email">Email Address</label>
            <input type="email" name="email" required value={email} onChange={e => updateFields({email: e.target.value})}/>
            <label for="telephone">Contact Number</label>
            <input type="tel" name="telephone" required value={number} onChange={e => updateFields({number: e.target.value})}/>

        </div>
    )
}