const blogs = [
  { id: 1, title: "Introduction to Next.js", author: "John Doe", url: "next.com", likes: 0 },
  { id: 2, title: "Getting Started with Next.js", author: "Jane Smith", url: "next.com/getting-started", likes: 5 },
  {id: 3, title: "Next.js Features", author: "Alice Johnson", url: "next.com/features", likes: 10},
]

let nextId = 4

export const getBlogs = () => {
  return blogs
}

export const addBlog = (title: string, author: string, url: string) => {
  blogs.push({ id: nextId++, title, author, url, likes: 0 })
}

export const getBlogById = (id: number) => {
  return blogs.find((blog) => blog.id === id)
}

export const addLikeBlog = (id: number) => {
  const blog = getBlogById(id)
  if (blog) {
    blog.likes += 1
  }
  return blog
}