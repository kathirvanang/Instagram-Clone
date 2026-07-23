import React, { useEffect, useState } from 'react' // Cleaned up imports
import { useParams , Link , useNavigate } from 'react-router-dom'

function ViewStory() {
  const { id , tot} = useParams();
  const [story, setStory] = useState(null); 
  const navigate = useNavigate();


  useEffect(() => {
    // Corrected typo from 'fitch' to 'fetch'
    fetch(`http://localhost:3000/stories/${id}`)
      .then(response => response.json())
      .then(data => setStory(data))
      .catch(error => console.error(error));
  }, [id])

 if(id > tot || id<=0){
    navigate('/')
}

  return (
    <div>{story ?
      <div className='d-flex justify-content-center align-items-center'>
        <Link to={`/story/${Number(id) - 1}/${tot}`}><i className="bi bi-arrow-left-circle p-4 fs-5"></i></Link>
        <img className='vh-20 rounded-4' src={story.image} alt="Story"/>
        <Link to={`/story/${Number(id) + 1}/${tot}`}><i className="bi bi-arrow-right-circle p-4 fs-5"></i></Link>
      </div> : 
    <div>Loading...</div>}</div>
  
  )
}

export default ViewStory