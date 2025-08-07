# Docker
```
docker compose up --build
```

# ENV
set up env
test postgresql db (Supabase)

```
# Connect to Supabase via connection pooling
DATABASE_URL="postgresql://postgres.dpupqwurcyngoocoqmqd:Fleddd123@aws-0-eu-north-1.pooler.supabase.com:5432/postgres"

# Direct connection to the database. Used for migrations
DIRECT_URL="postgresql://postgres.dpupqwurcyngoocoqmqd:Fleddd123@aws-0-eu-north-1.pooler.supabase.com:5432/postgres"
BASE_URL="http://localhost:3000"
JWT_SECRET="verysecretkey"
```
