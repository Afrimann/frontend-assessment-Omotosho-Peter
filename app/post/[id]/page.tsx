'use client'
import { fetchPost } from "@/app/api/posts"
import { useQuery } from "@tanstack/react-query"
import { useParams, useRouter } from "next/navigation"

export default function PostContent() {
    const params = useParams()
    const router = useRouter()
    const { isLoading, data: post, error, isError } = useQuery({
        queryKey: ['posts', params.id],
        queryFn: () => fetchPost(params.id)
    })
    console.log(params.id);
    if (isLoading) {
        return <div>Loading...</div>
    }
    if (isError) {
        return <div>Error: ${error.message}</div>
    }
    return (
        <div>
            <button onClick={router.back}>Back to Posts</button>
            <h1>{post.title}</h1>
            <p>{post.body}</p>
            <button>Edit</button>
            <button>Delete</button>
        </div>
    )
}