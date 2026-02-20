import {  createContext, useReducer } from "react";


 export  const PostList1 = createContext({
    postList :[],
    addPost : () => {},
});



const Default_list=[
{
 email:"saina@123",
 password:"waiz",
 
 
},
{
  email :"waiz@123",
  password: "saina",
 
}

];
const postlistReducer=(currPostList,action)=>{
  const newlist =currPostList;
  if(action.type === "ADD"){
return newlist = [...currPostList,{email:action.payload.email,password:action.payload.password}];
  }
}


 export const PostListProvider = ({Children})=>{
   
const [postList, dispatchpostList]=useReducer(postlistReducer,Default_list);

  const addPost =(email,password)=>{
      const newItem = [{
        type : "ADD",
        payload: {email:email,password:password},
      }]
      dispatchpostList(newItem);
}

    return (<PostList1.Provider value={{
       postList,
        addPost,
       
    }}>
        {Children}
    </PostList1.Provider>
    );
};


export default PostListProvider;
