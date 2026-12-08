const jwt = require('jsonwebtoken')
const { SECRET } = require('./config')
const { User, Session } = require('../models')

const tokenExtractor = async (req, res, next) => {
  const authorization = req.get('authorization')
  if (!authorization || !authorization.toLowerCase().startsWith('bearer ')) {
    return res.status(401).json({ error: 'token missing' })
  }
  const token = authorization.substring(7)
  try {
    req.decodedToken = jwt.verify(token, SECRET)
  } catch {
    return res.status(401).json({ error: 'token invalid' })
  }
  // server-side session: token is only valid while its session row exists
  const session = await Session.findOne({ where: { token }, include: User })
  if (!session || !session.user) {
    return res.status(401).json({ error: 'session expired' })
  }
  if (session.user.disabled) {
    return res.status(401).json({ error: 'account disabled, please contact admin' })
  }
  req.user = session.user
  req.token = token
  next()
}

const errorHandler = (error, req, res, next) => {
  console.error(error.name, error.message)
  if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({ error: error.errors.map(e => e.message) })
  }
  if (error.name === 'SequelizeDatabaseError' || error.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({ error: error.message })
  }
  next(error)
}

module.exports = { tokenExtractor, errorHandler }
