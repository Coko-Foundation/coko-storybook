#!/bin/sh
pwd
./node_modules/.bin/start-storybook --docs -p ${STORYBOOK_PORT:-5000}
