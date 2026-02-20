import { useState } from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css'
import Header from './Component/Header';
import Sidebar from './Component/Sidebar';
import Createpost from './Component/CreatePost';
import PostList from './Component/PostList';
import PostListProvider from './store/post-list-store';
function App() {
  const [selectedTab,setSelectedTab]=useState("Home");

  return(
    <>
<PostListProvider>
<div className='app-container'>
<Sidebar selectedTab={selectedTab} setSelectedTab={setSelectedTab}/>
<div className='content'>
<Header/>
{selectedTab === 'Home' ? <PostList/> :<Createpost/> }
</div>
</div>
</PostListProvider>
</>
  );
  
};

export default App
