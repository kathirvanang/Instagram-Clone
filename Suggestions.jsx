import axios from 'axios';
import React,{useState,useEffect} from 'react'

function Suggestions() {

   const [profile,setProfile] = useState(null);
   const [suggestions,setSuggestions] =useState([]);

   useEffect(()=>
  {
     fetch("http://localhost:3000/profile")
       .then(response => response.json())
       .then(data => setProfile(data))
       .catch(err => console.log(err));

    fetch("http://localhost:3000/suggestions")
       .then(response => response.json())
       .then(data => setSuggestions(data))
       .catch(err => console.log(err));    
  },[]);

  const handleFollow = (suggestion) => {
  axios.post("http://localhost:3000/followers", {
    id: suggestion.id,
    username: suggestion.username,
    profilePic: suggestion.profilePic,
    following: true
  })
  .then(() => alert("Followed"))
  .catch(err => console.log(err));
};

  

  return (
    <div>
      <div className="suggestions w-75 m-4">
        <div className='d-flex gap-1 align-items-center'>
        <img  className="dp rounded-circle" src={profile?.profilePic} width="40" alt="Profile Picture"/>               
        <h6>{profile?.username}</h6>
        <small className="ms-auto text-primary">Switch</small>
      </div>

        <div className='d-flex'>
          <p>Suggestions for you</p>
          <b className="ms-auto">See all</b>
        </div>

         {suggestions.length > 0 ? (
          suggestions.map((suggestion) => (
            <div key={suggestion.id}>
              <div className='d-flex gap-1 align-items-center'>
                <img  className="dp rounded-circle" src={suggestion.profilePic} width="40" alt="Profile Picture"/>               
                <h6>{suggestion.username}</h6>
                <a className="ms-auto text-primary" onClick={() => handleFollow(suggestion)}>Follow</a>
                </div>
                </div>
          ))
         ):(
          <div>Loading...</div>
        )}
           </div>
    </div>
  );
}

export default Suggestions