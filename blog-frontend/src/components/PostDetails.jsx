import React, { useEffect, useState } from 'react';
import './PostDetails.css';

/**
 * PostDetail Component - Displays individual blog post details
 * 
 * This component fetches and displays a single blog post by its ID.
 * It provides a detailed view of the post content and navigation back to the post list.
 * 
 * Props:
 * - id: The unique identifier of the post to display
 * - onBack: Callback function to navigate back to the post list
 */
const PostDetail = ({ id, onBack }) => {
  // State to store the individual post data fetched from API
  const [post, setPost] = useState(null);

  /**
   * Effect hook that fetches a specific post from the backend API
   * Runs whenever the post ID changes
   * 
   * Process:
   * 1. Makes GET request to /api/posts/{id} endpoint
   * 2. Parses JSON response
   * 3. Updates post state with fetched data
   * 4. Handles errors by logging to console
   */
  useEffect(() => {
    fetch(`/api/posts/${id}`)
      .then((res) => res.json())
      .then((data) => setPost(data))
      .catch((err) => console.error('Error fetching post:', err));
  }, [id]); // Dependency array - runs when id changes

  // Show loading state while post data is being fetched
  if (!post) return <p>Loading...</p>;

  return (
    <div className="post-detail">
      {/* Post title */}
      <h2 className="post-detail-title">{post.title}</h2>
      
      {/* Post content */}
      <div className="post-detail-content">
        <p>{post.content}</p>
      </div>
      
      {/* Post creation timestamp */}
      <div className="post-detail-meta">
        <p className="post-detail-date">
          Created: {new Date(post.createdAt).toLocaleString()}
        </p>
      </div>
      
      {/* Back navigation button */}
      <button onClick={onBack} className="back-button">
        ← Back to Posts
      </button>
    </div>
  );
};

export default PostDetail;