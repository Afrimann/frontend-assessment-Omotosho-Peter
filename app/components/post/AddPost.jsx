'use client'
import PostForm from "./PostForm"
import usePosts from "@/app/hooks/usePosts"

export default function AddPost() {
    const {createPostMutation} = usePosts()
    const handleAddPost = (post) => {
        createPostMutation.mutate(post)
    }
    return (
        <div>
            <h2>Add New Post</h2>
            <PostForm onSubmit={handleAddPost} initialValue={{}} />
        </div>
    )
}