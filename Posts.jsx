import React,{ useEffect , useState} from 'react'

function Posts() {

  const [posts, setPosts] =useState([]);

  useEffect(()=>{
  fetch("http://localhost:3000/posts")
    .then((response) => response.json())
    .then((data) => setPosts(data))
    .catch((err) => console.log(err));
}, []);


  return (<>
      <div className='d-flex flex-column align-items-center'>
        {posts.length > 0 ? (
          posts.map((post) => (
            <div className="my-3" key={post.id}>
              <div className='d-flex gap-1 align-items-center'>
                <img  className="dp rounded-circle" src={post.user.profilePic} width="40" alt="Profile Picture"/>               
                <h6>{post.user.username}</h6>
                </div>
                <img className='image' src={post.image} width="400" alt='posts'/>

              <div className="d-flex gap-3 align-items-center my-2">
                  <span>
                    <i className="bi bi-heart me-1"></i>
                    {post.likes}
                  </span>

                  <span>
                    <i className="bi bi-chat me-1"></i>
                    {post.comments}
                  </span>

                  <span>
                    <i className="bi bi-send me-1"></i>
                    {post.shares}
                  </span>
                </div>
              <p>{post.caption}</p>
            </div>
          ))
        ) : (
          <div>Loading...</div>
        )}
      </div>
  </>
);
}


export default Posts