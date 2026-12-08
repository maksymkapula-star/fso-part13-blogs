const router = require('express').Router()
const bcrypt = require('bcryptjs')
const { User, Blog } = require('../models')
const { tokenExtractor } = require('../util/middleware')

const publicUser = user => {
  const { passwordHash, ...rest } = user.toJSON()
  return rest
}

router.get('/', async (req, res) => {
  const users = await User.findAll({
    include: { model: Blog, attributes: { exclude: ['userId'] } },
  })
  res.json(users)
})

router.post('/', async (req, res) => {
  const { username, name, password } = req.body
  const passwordHash = password ? await bcrypt.hash(password, 10) : null
  const user = await User.create({ username, name, passwordHash })
  res.status(201).json(publicUser(user))
})

router.get('/:id', async (req, res) => {
  const through = { attributes: ['read', 'id'] }
  if (req.query.read === 'true' || req.query.read === 'false') {
    through.where = { read: req.query.read === 'true' }
  }
  const user = await User.findByPk(req.params.id, {
    attributes: ['name', 'username'],
    include: {
      model: Blog,
      as: 'readings',
      attributes: { exclude: ['userId', 'createdAt', 'updatedAt'] },
      through,
    },
  })
  if (!user) {
    return res.status(404).json({ error: 'user not found' })
  }
  res.json(user)
})

router.put('/:username', tokenExtractor, async (req, res) => {
  const user = await User.findOne({ where: { username: req.params.username } })
  if (!user) {
    return res.status(404).json({ error: 'user not found' })
  }
  if (user.id !== req.user.id) {
    return res.status(401).json({ error: 'you can only change your own name' })
  }
  user.name = req.body.name
  await user.save()
  res.json(publicUser(user))
})

module.exports = router
