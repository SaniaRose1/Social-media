import { useContext } from "react";
import Post from "./Post";
import { PostList1} from "../store/post-list-store";

const PostList=()=>{

const{postList} =useContext(PostList1);
    return(
<>
{postList.map((post,index)=>(
<Post key={index} post={post}/>
))}
</>

    );
}
export default PostList;