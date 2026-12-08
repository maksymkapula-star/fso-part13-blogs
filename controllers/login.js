const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const router = require('express').Router()
const { SECRET } = require('../util/config')
const { User, Session } = require('../models')

router.post('/', async (req, res) => {
  const { username, password } = req.body
  const user = await User.unscoped().findOne({ where: { username } })
  const passwordCorrect = user && user.passwordHash && password
    ? await bcrypt.compare(password, user.passwordHash)
    : false

  if (!passwordCorrect) {
    return res.status(401).json({ error: 'invalid username or password' })
  }
  if (user.disabled) {
    return res.status(401).json({ error: 'account disabled, please contact admin' })
  }

  const token = jwt.sign({ username: user.username, id: user.id }, SECRET)
  await Session.create({ token, userId: user.id })

  res.status(200).json({ token, username: user.username, name: user.name })
})

module.exports = router
