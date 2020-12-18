const path = require('path')
const cloneDeep = require('lodash/cloneDeep')
const appRoot = require('app-root-path')

module.exports = ({ config }) => {
  const clonedConfig = cloneDeep(config)

  // make sure preview.js is transpiled
  const jsInclude = clonedConfig.module.rules[0].include
  jsInclude.push(path.resolve(__dirname, 'preview.js'))

  // define aliases so that you don't have to deal with dynamic imports
  clonedConfig.resolve.alias.appPreview = `${appRoot}/.storybook/preview`
  clonedConfig.resolve.alias.theme = `${appRoot}/app/theme`

  return clonedConfig
}
