import React, { useEffect, useState } from 'react'
import axios from 'axios'


function Profile() {

    const [profile,setProfile] = useState(null);
    const [followers, setFollowers] = useState([]);
    const [unFollow,setUnFollow] = useState(0);

    useEffect(()=>{
        axios.get('http://localhost:3000/profile')
        .then(data => setProfile(data.data))
        .catch(err => console.log(err))

        axios.get('http://localhost:3000/followers')
        .then(data => setFollowers(data.data))
        .catch(err => console.log(err))
    },[unFollow])

    function HandleOnChange(e){
        setProfile(prev => ({
        ...prev,
        [e.target.name]: e.target.value
        }))
    }

    const handleUpdate = async ()=>{
       axios.put('http://localhost:3000/profile',profile)
       .then(console.log("Updated"))
       .catch(err => console.log(err))
    }

    const handleUnFollow = (id) => {
  axios
    .delete(`http://localhost:3000/followers/${id}`)
    .then(() => {
      alert("Unfollowed");

      setFollowers(prev =>
        prev.filter(follower => follower.id !== id)
      );
    })
    .catch(err => console.log(err));
};

  return (
    <div className='m-5'>       
        {profile ? (
            <div>
                <img src={profile.profilePic} className="profile rounded-circle" alt="Profile" />
               <h5>{profile.username}</h5>
 
                  <input type="text"
                    value={profile.username}
                    name='username'
                    className='form-control my-4'
                    onChange={HandleOnChange}
                  />

                  <input type="name" 
                    name="profilePic"
                    value={profile.profilePic}
                    className='form-control my-4'
                    onChange={HandleOnChange}
                 />

                 <button className='btn btn-primary my-4' onClick={handleUpdate}>Update</button>
            </div>
        ) :(
           <div>Loading Profile...</div> 
        )} 
        <h3>Followers</h3>
        {followers.length > 0?(
            followers.map(followers =>
            (
                <div key={followers.id} className='d-flex my-4'>
                     {followers.username}
                    <button className="btn btn-secondary ms-auto" onClick={() => handleUnFollow(followers.id)}>Unfollow</button>
                </div>
            )
            )
        ):(
            <div>LoadingFollowers...</div>
        )}

    </div>
  )
}

export default Profile