import React, { useEffect, useState } from 'react';

function Post() {
  const [posts, setPosts] = useState([]); // Empty array for list

  useEffect(() => {
    fetch('http://localhost:3000/posts') // Your JSON Server resource endpoint
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div>
      {posts.length > 0 ? (
        <div>
          {posts.map((post) => (
            <div key={post.id}>{post.caption || post.title}</div>
          ))}
        </div>
      ) : (
        <div>Loading posts...</div>
      )}
    </div>
  );
}

export default Post;
