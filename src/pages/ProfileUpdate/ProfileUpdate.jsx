import React, { useState } from 'react'
import './ProfileUpdate.css'
import assets from '../../assets/assets'
function ProfileUpdate() {

    const [image, setimage] = useState(false);


    return (
        <div className='profile'>
            <div className='profile-container'>
                <form>
                    <h3>Profile Detail</h3>
                    <label htmlFor='avatar'>
                        <input onChange={(e)=>setimage(e.target.files[0])} type='file' id='avatar' accept='.png, .jpeg, .jpg' hidden />
                        <img src={image?URL.createObjectURL(image):assets.avatar_icon} alt='' />
                        upload profile image
                    </label>
                    <input type='text' placeholder='Your name' required />
                    <textarea placeholder='Your bio' required></textarea>

                    <button type='submit'>Update Profile</button>
                </form>
                <img className='profile-pic' src={image ? URL.createObjectURL(image) : assets.logo_icon} alt='' />
            </div>
            
        </div>
    )
}

export default ProfileUpdate
