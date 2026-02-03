export async function fetchPosts () {
    const response = await fetch('http://localhost:3001/posts')
    const data = await response.json()
    return data
}

export async function fetchPost(id) {
    const response = await fetch(`http://localhost:3001/posts/${id}`)
    const data = await response.json()
    return data
}  

export async function createPost(post) {
    const response = await fetch('http://localhost:3001/posts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(post)
    })
    const data = await response.json()
    return data
}

export async function updatePost( post) {
    const response = await fetch(`http://localhost:3001/posts/${post.id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(post)
    })
    const data = await response.json()
    return data
}

export async function deletePost(id) {
    const response = await fetch(`http://localhost:3001/posts/${id}`, {
        method: 'DELETE'
    })
    const data = await response.json()
    return data
}
