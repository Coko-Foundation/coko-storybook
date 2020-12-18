#!/bin/sh

# Find location of original script in order to load config from module
scriptPath=$(dirname -- "$(readlink -f -- "$0")")
configDirPath=${scriptPath}/config
echo $configDirPath

./node_modules/.bin/start-storybook \
  --port ${STORYBOOK_PORT:-5000} \
  --config-dir $configDirPath
