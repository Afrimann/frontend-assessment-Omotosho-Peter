'use client'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import AddPost from '../components/post/AddPost'
import { deletePost, fetchPosts } from '../api/posts'
import { useRouter } from 'next/navigation'
import usePosts from '../hooks/usePosts'

export default function PostLists() {
    const router = useRouter()
    const { isLoading, isError, error, data: posts, deletePostMutation } = usePosts()
    const handleDeletePost = (id: string) => {
        deletePostMutation.mutate(id)
    }
    if (isLoading) {
        return <div>Loading...</div>
    }
    if (isError) {
        return <div>Error: ${error.message}</div>
    }
    return (
        <div>
            <h1>PostLists</h1>
            <AddPost />
            <div className='flex flex-col gap-2'>
                {posts.map((post: any) => (
                    <div key={post.id} className='bg-[#777]'>
                        <h4 className='cursor-pointer' onClick={() => router.push(`/post/${post.id}`)}>{post.title}</h4>
                        <button onClick={() => router.push(`/post/${post.id}/edit`)}>Edit</button>
                        <button onClick={() => handleDeletePost(post.id)}>Delete</button>
                    </div>
                ))}
            </div>
        </div>
    )
}