import { useState } from "react";

const Likes = () => {
  const [likes, setLikes] = useState(3);

  const handleLike = () => {
    setLikes(likes + 1);
  };

  return (
    <div className="likes">
      <p>{likes} people like this review.</p>
      <button onClick={handleLike}>Like</button>
    </div>
  );
};

export default Likes;
