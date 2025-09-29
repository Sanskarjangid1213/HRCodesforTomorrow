import { rootSliceApi } from "./rootSliceapi";
export interface Post {
    id: number;
    title: string;
    body: string;
    userId: number;
}
    


    const Api = rootSliceApi.injectEndpoints({
        endpoints: (build) => ({
            getPosts: build.query<Post[],void>({
                query: () => ({
                    url: '/posts',
               
                }),
                providesTags: ['Post']
            }),
    })
    })
    export const { useGetPostsQuery } = Api;

                    