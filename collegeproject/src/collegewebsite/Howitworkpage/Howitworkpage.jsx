import React from 'react'
import '../Howitworkpage/Howitwork.css'
import { useNavigate } from 'react-router-dom'
import { Marriagehall } from './Marriagehall'

export const Howitworkpage = () => {
  const navigate=useNavigate()
  return (
    <>
    <div>
      <div className='howitwork'>
        <div>
          <div>
            <div className='workbuttons'>
              <p className='para1' onClick={()=>navigate('/marriagehall')}>Marriage hall</p>
              <p className='para1' onClick={()=>navigate('/orphanage')}>Orphanage</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}
