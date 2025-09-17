#!/bin/bash
set -e

if [ ! -d ".git" ]; then
  echo "Initializing git repository..."
  git init
fi

if ! git remote | grep -q origin; then
  git remote add origin https://github.com/hija-happy-sgx/BookLibraryAPI-Backend.git
fi

git branch -M main
git add .
git commit -m "first commit"
git push -u origin main
echo "✅ Code pushed successfully!"
