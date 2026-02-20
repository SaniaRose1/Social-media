const Post=({post})=>{
    return(
    <div post-card style={{padding:"20px"}}>
<div className="card" style={{width: "18rem"}}>
 
  <div className="card-body">
    <h5 className="card-title">{post.email}</h5>
    <p className="card-text">{post.password}</p>
</div>
</div>
</div>

    );
};
export default Post;