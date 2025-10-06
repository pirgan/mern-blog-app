import React, { useState } from 'react';
import './App.css';
import AddPost from './components/AddPost';
import PostList from './components/PostList';
import PostDetail from './components/PostDetails';

/**
 * Main App Component - Blog Application
 * 
 * This component manages the overall application state and routing between different views:
 * - Post list view (default)
 * - Individual post detail view
 * 
 * State Management:
 * - refreshKey: Used to trigger re-fetching of posts when new posts are added or deleted
 * - currentPostId: Controls which view is displayed (null = list view, postId = detail view)
 */
export default function App() {
  // State for managing post list refresh - increments to trigger useEffect in PostList
  const [refreshKey, setRefreshKey] = useState(0);
  
  // State for navigation - null shows post list, postId shows individual post
  const [currentPostId, setCurrentPostId] = useState(null);

  /**
   * Handles refreshing the post list by incrementing the refresh key
   * This triggers the useEffect in PostList component to re-fetch posts
   */
  const handleRefresh = () => setRefreshKey((prev) => prev + 1);

  return (
    <div className="center-container">
      <main className="responsive-container">
        <h1 className="main-title">🚀 MERN Blog</h1>
        
        {/* Conditional rendering based on current view */}
        {currentPostId ? (
          // Show individual post detail view
          <div className="post-detail-container">
            <PostDetail
              id={currentPostId}
              onBack={() => setCurrentPostId(null)} // Navigate back to post list
            />
          </div>
        ) : (
          // Show main blog view with add post form and post list
          <div className="main-content">
            <AddPost onPostAdded={handleRefresh} />
            <PostList
              refreshKey={refreshKey}
              handleRefresh={handleRefresh}
              onSelectPost={(id) => setCurrentPostId(id)} // Navigate to post detail
            />
          </div>
        )}
      </main>
    </div>
  );
}