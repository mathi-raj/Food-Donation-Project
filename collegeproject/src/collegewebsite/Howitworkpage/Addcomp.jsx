import React from 'react'

export const Addcomp = ({
    label,
    name,
    type="text",
    placeholder,
    HandleInp,
    value
}) => {
  return (
    <>
    <div>
        <div>
            <div className='Addinpcomp'>
                <label htmlFor={name}>
                {label}    
                </label><br/>
                <input
                 type={type}
                 placeholder={placeholder}
                 name={name}
                 id={name}
                 value={value || ""}
                 onChange={(e)=>HandleInp(name,e.target.value)}/>
            </div>
        </div>
    </div>
    </>
  )
}
