import {ApolloClient, InMemoryCache, gql, HttpLink, from, ApolloLink, createHttpLink} from "@apollo/client";
import {ApolloProvider, useQuery} from "@apollo/client/react";
import {useApolloQuery} from "./useApolloQuery.tsx";


const link = createHttpLink({
    uri: 'https://graphqlzero.almansi.me/api',
});
const client = new ApolloClient({
    link,
    cache:new InMemoryCache()
});



export const AppApolloProvider = ({children})=>{

    return(
        <ApolloProvider client={client}>{children} </ApolloProvider>
     )
}

export const QUERYFORALLPOST = gql`
    query ($options: PageQueryOptions) {
                posts(options: $options) {
                    data {
                      id
                      title
                      body
                    }
              }
    }
`;
