import { getBlogs } from '../services/blogs'
import Link from 'next/link'
import { searchBlog } from '../actions/blogs'
import { Suspense } from 'react'

const BlogList = async ({
    searchParams,
}: {
    searchParams: Promise<{ title?: string }>
}) => {
    const { title } = await searchParams
    const allBlogs = getBlogs()
    const blogs = title
        ? allBlogs.filter((blog) =>
              blog.title.toLowerCase().includes(title.toLowerCase())
          )
        : allBlogs

    return (
        <div>
            <h1>Blogs</h1>
            <form action={searchBlog}>
                <input type="text" name="title" placeholder="Search by title..."></input>
                <button type="submit">Search</button>
            </form>
            <ul>
                {blogs.sort((a, b) => b.likes - a.likes).map((blog) => (
                    <li key={blog.id}>
                        <Link href={`/blogs/${blog.id}`}>
                            <h2>{blog.title}</h2>
                        </Link>
                        <p>By {blog.author}</p>
                        <p>Likes: {blog.likes}</p>
                        <Link href={blog.url} target="_blank" rel="noopener noreferrer">
                            Read more
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}

const Blogs = ({
    searchParams,
}: {
    searchParams: Promise<{ title?: string }>
}) => {
    return (
        <Suspense fallback={<p>Loading blogs...</p>}>
            <BlogList searchParams={searchParams} />
        </Suspense>
    )
}

export default Blogs