

import React from 'react'
import ReactDOM from 'react-dom/client'
import PostListProvider from './store/post-list-store';
import App from './App.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PostListProvider>
    <App />
    </PostListProvider>
  </React.StrictMode>
)
