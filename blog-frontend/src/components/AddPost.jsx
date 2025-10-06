// src/components/AddPost.jsx

import React, { useState } from 'react';
import './AddPost.css';

/**
 * AddPost Component - Form for creating new blog posts
 * 
 * This component provides a form interface for users to create new blog posts.
 * It manages form state locally and communicates with the backend API to submit posts.
 * 
 * Props:
 * - onPostAdded: Callback function triggered after successful post creation
 *                Used to refresh the post list in the parent component
 */
function AddPost({ onPostAdded }) {
  // Form state - manages title and content input values
  const [form, setForm] = useState({ title: '', content: '' });

  /**
   * Handles input changes for both title and content fields
   * Uses computed property names to update the correct field based on input name
   * 
   * @param {Event} e - Input change event
   */
  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  /**
   * Handles form submission to create a new post
   * 
   * Process:
   * 1. Prevents default form submission behavior
   * 2. Sends POST request to backend API with form data
   * 3. On success: clears form and triggers parent refresh
   * 4. On error: logs error to console
   * 
   * @param {Event} e - Form submit event
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Send POST request to backend API
      const res = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        // Success: clear form and notify parent component
        setForm({ title: '', content: '' });
        onPostAdded(); // Triggers refresh of post list
      } else {
        console.error('Failed to create post');
      }
    } catch (err) {
      console.error('Error:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-post-form">
      <h2>Add New Post</h2>
      
      {/* Title input field */}
      <input
        type="text"
        name="title"
        placeholder="Enter post title..."
        value={form.title}
        onChange={handleChange}
        required
        className="form-input"
      />
      
      {/* Content textarea field */}
      <textarea
        name="content"
        placeholder="Write your post content here..."
        value={form.content}
        onChange={handleChange}
        required
        rows={6}
        className="form-textarea"
      />
      
      {/* Submit button */}
      <button type="submit" className="submit-button">
        Create Post
      </button>
    </form>
  );
}

export default AddPost;