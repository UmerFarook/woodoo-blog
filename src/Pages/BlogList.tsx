import React from 'react';
import {ApolloProvider, useQuery} from "@apollo/client/react";
import {QUERYFORALLPOST} from "../apollo/client.tsx";
import {useApolloQuery} from "../apollo/useApolloQuery.tsx";
import BlogPost from "../components/BlogPost.tsx";
import {useLoaderData, useNavigation} from "react-router-dom";

function BlogList(props) {
    const {posts,loading,error} = useApolloQuery();
    //const posts = useLoaderData();

    if(loading) {
        return (<>Loading...!!!</>)
    }
    if(error) {
        return (<>Its an error </>)
    }
    console.log();
    if(posts){
        return (
            <><BlogPost posts={posts}></BlogPost> </>
        )
    }


}

export default BlogList;