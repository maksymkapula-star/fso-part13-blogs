const express = require('express')

const blogsRouter = require('./controllers/blogs')
const usersRouter = require('./controllers/users')
const loginRouter = require('./controllers/login')
const logoutRouter = require('./controllers/logout')
const authorsRouter = require('./controllers/authors')
const readinglistsRouter = require('./controllers/readinglists')
const resetRouter = require('./controllers/reset')
const { errorHandler } = require('./util/middleware')

const app = express()
app.use(express.json())

app.get('/', (req, res) => res.send('ok'))
app.use('/api/blogs', blogsRouter)
app.use('/api/users', usersRouter)
app.use('/api/login', loginRouter)
app.use('/api/logout', logoutRouter)
app.use('/api/authors', authorsRouter)
app.use('/api/readinglists', readinglistsRouter)
// wipes every table: only mounted when running against the test database
if (process.env.TESTING === 'true') {
  app.use('/api/reset', resetRouter)
}

app.use(errorHandler)

module.exports = app
