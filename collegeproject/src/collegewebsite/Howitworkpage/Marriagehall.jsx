import React from 'react'
import { Howitworkpage } from './Howitworkpage'
import '../Howitworkpage/Marriagehall.css'
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';

export const Marriagehall = () => {

    const navigate = useNavigate()
    return (
        <>
            <div>
                <div>
                    <Howitworkpage />
                    <div>

                        <div className='marriagehall'>
                            <div>
                                <button className='addbutton' onClick={()=>navigate('/add')}><AddIcon sx={{position:"relative",fontSize:"19px",top:"3px",left:"-5px"}}/> Add</button>
                            </div>
                            <div className='divdatas'>
                                <p>hello</p>
                            </div>
                            <div className='divdatas'>
                                <p>hello</p>
                            </div>
                            <div className='divdatas'>
                                <p>hello</p>
                            </div>
                            <div className='divdatas'>
                                <p>hello</p>
                            </div>
                            <div className='divdatas'>
                                <p>hello</p>
                            </div>
                            <div className='divdatas'>
                                <p>hello</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
