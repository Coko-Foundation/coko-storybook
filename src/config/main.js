/* eslint-disable import/no-dynamic-require, global-require */

const merge = require('lodash/merge')
const appRoot = require('app-root-path')

const defaults = {
  stories: [`${appRoot}/stories/**/*.stories.@(js|md|mdx)`],
  addons: [
    {
      name: '@storybook/addon-essentials',
      options: {
        backgrounds: false,
      },
    },
  ],
  core: {
    builder: 'webpack5',
  },
}

let main

try {
  const mainOverrides = require(`${appRoot}/.storybook/main.js`)
  main = merge(defaults, mainOverrides)
} catch (e) {
  // console.error(e)
  console.warn('Local overrides for main.js not found. Applying defaults')
  main = defaults
}

module.exports = main
