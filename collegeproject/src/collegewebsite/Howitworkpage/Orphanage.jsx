import React from 'react'
import { Howitworkpage } from '../Howitworkpage/Howitworkpage'
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';

export const Orphanage = () => {
    const navigate=useNavigate()
    return (
        <>

            <div>
                <div>
                    <Howitworkpage />
                    <div>
                        <div>
                            <div className='marriagehall'>
                                <div>
                                    <button className='addbutton' onClick={() => navigate('/add')}><AddIcon sx={{ position: "relative", fontSize: "19px", top: "3px", left: "-5px" }} /> Add</button>
                                </div>
                                <div className='divdatas'>
                                    <p>welcome</p>
                                </div>
                                <div className='divdatas'>
                                    <p>welcome</p>
                                </div>
                                <div className='divdatas'>
                                    <p>welcome</p>
                                </div>
                                <div className='divdatas'>
                                    <p>welcome</p>
                                </div>
                                <div className='divdatas'>
                                    <p>welcome</p>
                                </div>
                                <div className='divdatas'>
                                    <p>welcome</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
