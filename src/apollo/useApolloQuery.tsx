import {QUERYFORALLPOST} from "./client.tsx";
import {useQuery} from "@apollo/client/react";

export const useApolloQuery = ()=>{
    const {data:posts,loading,error} = useQuery(QUERYFORALLPOST);
    const refinedPost= posts?.posts.data;
    return ({posts:refinedPost,loading,error})
}