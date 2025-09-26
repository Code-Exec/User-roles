#!/bin/sh

cd back-end

echo "Push scheme to DB..."
npx prisma db push

echo "Seeding base..."
npx prisma db seed
