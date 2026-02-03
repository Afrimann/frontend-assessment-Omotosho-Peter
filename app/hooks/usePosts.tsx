import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createPost, deletePost, fetchPosts, updatePost } from "../api/posts";

export default function usePosts() {
    const queryClient = useQueryClient()
    const postQuery = useQuery({
        queryKey: ['posts'],
        queryFn: fetchPosts
    })
    const createPostMutation = useMutation({
        mutationFn: createPost,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['posts']
            })
            console.log('Post created successfully');
        }
    })
    const updatePostMutation = useMutation({
        mutationFn: updatePost,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['posts']
            })
            console.log('Post updated successfully');
        }
    })
    const deletePostMutation = useMutation({
        mutationFn: deletePost,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['posts']
            })
            console.log('Post deleted successfully');
        }
    })
    return {
        ...postQuery,
        createPostMutation,
        updatePostMutation,
        deletePostMutation
    }
}