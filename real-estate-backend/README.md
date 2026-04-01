# real_estate_website_project

Create a real estate website for easier controls and making it user friendly.

## Sample data (PostgreSQL)

With the DB running and `DATABASE_URL` in `app/database.py` correct, from this folder run:

```bash
python seed_properties.py
```

This creates agent `seed.agent@estatehub.com` / `Agent123!` and **20** sample listings (with image URLs). Use `--reset` to replace that agent’s listings or `--append` to add another copy of the batch.
