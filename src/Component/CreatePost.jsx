import { useContext, useRef } from "react";
import { PostList1 } from "../store/post-list-store";

const Createpost =()=>{
  const {addPost}=useContext(PostList1);
  const email =useRef();
  const password=useRef();

  const handleClick = ()=>{
   const email1 = email.current.value;
   const password1 = email.current.value;
   addPost(email1,password1);
   email1.current.value="";
   password1.current.value="";
  }
    return(
<form style={{padding:"40px"}} onClick={handleClick}>
  <div className="mb-3">
    <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" ref={email} />
    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
  </div>
  <div className="mb-3">
    <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
    <input type="password" className="form-control" id="exampleInputPassword1" ref={password} />
  </div>
  <div className="mb-3 form-check">
    <input type="checkbox" className="form-check-input" id="exampleCheck1" />
    <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
  </div>
  <button type="submit" className="btn btn-primary"  >Submit</button>
</form>
    );
};
export default Createpost;