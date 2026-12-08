# Blogs API (Postgres + Sequelize)

Full Stack Open part 13.

## Setup

1. Copy `.env.example` to `.env` and fill in `DATABASE_URL`, `TEST_DATABASE_URL` and `SECRET`.
2. `npm install`
3. `npm start` – migrations run automatically on start-up. `npm run migration:down` undoes the latest one.

## Tests

```bash
npm run start:test   # in one terminal, uses TEST_DATABASE_URL
npm test             # in another
```

`commands.sql` holds the SQL from exercise 13.2 and `cli.js` prints all blogs (exercise 13.3).
