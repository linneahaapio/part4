const lodash = require('lodash')

const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  const reducer = (sum, blog) => {
    return sum + blog.likes
  }

  return blogs.reduce(reducer, 0)
}

const favoriteBlog = (blogs) => {
  const reducer = (favorite, blog) => {
    return blog.likes > favorite.likes ? blog : favorite
  }

  return blogs.reduce(reducer, blogs[0])
}

const mostBlogs = (blogs) => {
  const authors = lodash.groupBy(blogs, 'author')

  const authorBlogsMapper = (blogs, author) => ({
    author,
    blogs: blogs.length,
  })
  const authorBlogs = lodash.map(authors, authorBlogsMapper)

  return lodash.maxBy(authorBlogs, 'blogs')
}

const mostLikes = (blogs) => {
  const authors = lodash.groupBy(blogs, 'author')

  const authorLikesMapper = (blogs, author) => ({
    author,
    likes: lodash.sumBy(blogs, 'likes'),
  })
  const authorLikes = lodash.map(authors, authorLikesMapper)

  return lodash.maxBy(authorLikes, 'likes')
}

module.exports = {
  dummy,
  totalLikes,
  favoriteBlog,
  mostBlogs,
  mostLikes,
}
