import React from 'react'
import './rightsidebar.css'
import assets from '../../assets/assets'
function Rightsidebar() {
    return (
        <div className='rs'>
            <div className='rs-profile'>
                <img src={assets.profile_img} alt='' />
                <h3>Richard <img src={assets.green_dot} className="dot" alt='Online' /></h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
            </div>
            <hr />
            <div className='rs-media'>
                <p>Media, Links and Docs</p>
                <div className='rs-media-grid'>
                    <img src={assets.pic1} alt='' />
                    <img src={assets.pic2} alt='' />
                    <img src={assets.pic3} alt='' />
                    <img src={assets.pic4} alt='' />
                    <img src={assets.pic1} alt='' />
                    <img src={assets.pic2} alt='' />
                </div>
                <button>Log Out</button>
            </div>
        </div>
    )
}

export default Rightsidebar
