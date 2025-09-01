import React from 'react'
import './chatBox.css'
import assets from '../../assets/assets'
function ChatBox() {
    return (
        <div className='chat-box'>
            <div className='chat-user'>
                <img src={assets.profile_img} alt='Profile' />
                <p>Richard sanfornd <img src={assets.green_dot} className="dot" alt='Online' /></p>
                <img src={assets.help_icon}  className="help-icon" alt='help' />
            </div>


            <div className='chat-msg'>
                <div className='s-msg'>
                    <p className='msg'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                    <div>
                        <img src={assets.profile_img} />
                        <p>
                            2:30PM
                        </p>
                    </div>
                </div>  
                <div className='s-msg'>
                    <img className='msg-img' src={assets.pic1} alt=''/>
                    <div>
                        <img src={assets.profile_img} />
                        <p>
                            2:30PM
                        </p>
                    </div>
                </div>  
                <div className='r-msg'>
                    <p className='msg'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                    <div>
                        <img src={assets.profile_img} />
                        <p>
                            2:30PM
                        </p>
                    </div>
                </div>  

            </div>













            <div className='chat-input'> 
                <input type="text" placeholder='Send a message' />
                <input type='file' id='image ' accept='image/png, image/jpeg, image/jpg' hidden />
                <label htmlFor='image'>
                    <img src={assets.gallery_icon} alt='' />
                </label>
                <img src={assets.send_button} alt='' />
            </div>
        </div>
    )
}

export default ChatBox
