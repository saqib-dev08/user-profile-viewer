import React from 'react'

const Info = () => {
  return (
    <div>
        <form>
        <h1>INFORMATION</h1>
        <input type="text" className='name' placeholder='Enter your full name' required/>
        <input type="text" className='fname' placeholder="Enter your father's name" required/>
        <input type="date" className='dob' placeholder='Enter your date of birth' required/>
        <input type="number" className='cnic' maxLength='13' minLength='13' placeholder='Enter your cnic' required/>
        <input type="email" className='email' placeholder='Enter your email' required/>
<select name='gender' className='gender' required>
    <option value=''>Select your gender</option>
    <option value='male'>Male</option>
    <option value='female'>Female</option>
</select>
<select name='education' className='education' required>
    <option value=''>Select your education</option>
    <option value='Matriculation'>Matriculation</option>
    <option value='Intermediate'>Intermediate</option>
    <option value='Graduation'>Graduation</option>
</select>
        <input type="text" className='nation' placeholder='Enter your nationality' required/>
        <input type="submit" value="Confirm" />
        </form>
    </div>
  )
}

export default Info