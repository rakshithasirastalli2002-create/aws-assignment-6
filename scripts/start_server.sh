#!/bin/bash

echo "Starting application..."

cd /var/www/aws-assignment-6/app

nohup node server.js > /var/log/aws-assignment-6.log 2>&1 &

echo "Application started successfully"

