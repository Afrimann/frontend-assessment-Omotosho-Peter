'use client'
import { deletePost, fetchPost, updatePost } from "@/app/api/posts";
import PostForm from "@/app/components/post/PostForm";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";

export default function EditPostContent() {
    const params = useParams()
    const queryClient = useQueryClient()
    const router = useRouter()
    const { isLoading, data: post, error, isError } = useQuery({
        queryKey: ['posts', params.id],
        queryFn: () => fetchPost(params.id)
    })
    console.log(params.id);
    const updatePostMutation = useMutation({
        mutationFn: updatePost,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ['posts', params.id]
            })
            alert('Updated Successfully')
        }
    })


    if (isLoading) {
        return <div>Loading...</div>
    }
    if (isError) {
        return <div>Error: ${error.message}</div>
    }

    const handleUpdatePost = (updatedPost: any) => {
        updatePostMutation.mutate({id: params.id, ...updatedPost})
        router.back()
    }

    return(
        <div>
            <PostForm initialValue={post} onSubmit={handleUpdatePost}/>
        </div>
    )
}