import React from 'react'
import './Chat.css'
import Leftsidebar from '../../components/Leftsidebar/leftsidebar'
import ChatBox from '../../components/chatBox/chatBox'
import Rightsidebar from '../../components/rightsidebar/rightsidebar'
function Chat() {
    return (
        <div  className='chat'>
            <div className='chat-container'>
                <Leftsidebar/>
                <ChatBox />
                <Rightsidebar/>
            </div>
        </div>
    )
}

export default Chat
