// src/components/PostList.jsx

import React, { useEffect, useState } from 'react';
import './PostList.css';

/**
 * PostList Component - Displays a list of all blog posts
 * 
 * This component fetches and displays all blog posts from the backend API.
 * It provides functionality to view individual posts and delete posts.
 * 
 * Props:
 * - refreshKey: Number that triggers re-fetching when changed
 * - handleRefresh: Function to trigger parent component refresh
 * - onSelectPost: Callback function to navigate to individual post view
 */
function PostList({ refreshKey, handleRefresh, onSelectPost }) {
  // State to store the list of posts fetched from API
  const [posts, setPosts] = useState([]);

  /**
   * Effect hook that fetches posts from the backend API
   * Runs whenever refreshKey changes (triggered by parent component)
   * 
   * Process:
   * 1. Makes GET request to /api/posts endpoint
   * 2. Parses JSON response
   * 3. Updates posts state with fetched data
   * 4. Handles errors by logging to console
   */
  useEffect(() => {
    fetch('/api/posts')
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch((err) => console.error('Failed to fetch posts:', err));
  }, [refreshKey]); // Dependency array - runs when refreshKey changes

  /**
   * Handles deletion of a specific post
   * 
   * Process:
   * 1. Sends DELETE request to backend API for specific post ID
   * 2. On success: triggers parent component refresh to update the list
   * 3. On error: logs error to console
   * 
   * @param {string} id - The ID of the post to delete
   */
  const deletePost = (id) => {
    fetch(`/api/posts/${id}`, {
      method: 'DELETE',
    })
      .then(() => handleRefresh()) // Trigger refresh after successful deletion
      .catch((err) => console.error('Failed to fetch posts:', err));
  };

  return (
    <div className="post-list-container">
      <h2 className="post-list-title">Blog Posts</h2>
      
      {/* Conditional rendering based on posts availability */}
      {posts.length === 0 ? (
        // Show message when no posts exist
        <div className="no-posts-message">
          <p>No posts found. Create your first post above!</p>
        </div>
      ) : (
        // Render grid of posts
        <div className="posts-grid">
          {posts.map((post) => (
            <div key={post._id} className="post-card">
              {/* Post title */}
              <h3 className="post-title">{post.title}</h3>
              
              {/* Post content preview (first 150 characters) */}
              <p className="post-preview">
                {post.content.length > 150 
                  ? `${post.content.substring(0, 150)}...` 
                  : post.content
                }
              </p>
              
              {/* Post creation timestamp */}
              <div className="post-meta">
                <small className="post-date">
                  {new Date(post.createdAt).toLocaleString()}
                </small>
              </div>
              
              {/* Action buttons */}
              <div className="post-actions">
                {/* View button - navigates to post detail */}
                <button
                  onClick={() => onSelectPost(post._id)}
                  className="action-button view-button"
                >
                  Read More
                </button>

                {/* Delete button */}
                <button
                  onClick={() => deletePost(post._id)}
                  className="action-button delete-button"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
        
export default PostList;