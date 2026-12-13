#!/bin/bash
echo "Installing dependencies..."

cd /var/www/aws-assignment-6

if [ -f package.json ]; then
    npm install --production
fi

echo "Dependencies installed"
