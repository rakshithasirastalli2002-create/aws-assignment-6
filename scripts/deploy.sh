#!/bin/bash

echo "Starting deployment..."

bash scripts/install_dependencies.sh

bash scripts/stop_server.sh

bash scripts/start_server.sh

echo "Deployment completed successfully!"

