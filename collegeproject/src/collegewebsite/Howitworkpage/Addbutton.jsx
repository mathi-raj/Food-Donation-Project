import { Place } from '@mui/icons-material'
import React from 'react'

export const Addbutton = () => {

   
  return (
    <>
    <div>
        <div>
            <div className='addformpage'>
                <form className='addform'>
                   <label htmlFor="name">Marriage Hall Name :</label><br/><br/>
                   <input type='text' placeholder='Enter your MarriageHall Name'/><br/><br/>
                   <label htmlFor="phno">Phone Number :</label><br/><br/>
                   <input className='inp2' type="number" placeholder='Enter your phone number' /><br/><br/>
                   <label htmlFor="address">Address :</label><br/><br/>
                   <textarea className='inp3' type="text" placeholder='Enter your Address' /><br/><br/>
                   <label htmlFor="state" id='state'>State :</label><br/><br/>
                   <select className='inp4' name="state" id="state">
                    <option value="Tamilnadu">Tamilnadu</option>
                    <option value="kerela">kerela</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="telungana">telungana</option>
                    <option value="Andra pradhesh">Andra pradhesh</option>
                   </select><br/><br/>
                   <button className='submitbutton'>Submit</button>
                </form>
            </div>
        </div>
    </div>
    </>
  )
}
