const path = require('path')
const cloneDeep = require('lodash/cloneDeep')
const appRoot = require('app-root-path')

module.exports = ({ config }) => {
  const clonedConfig = cloneDeep(config)

  // make sure preview.js is included
  const jsInclude = clonedConfig.module.rules[0].include
  jsInclude.push(path.resolve(__dirname, 'preview.js'))

  // make sure @coko/storybook is not excluded, as it comes without a dist folder
  // eslint-disable-next-line func-names
  clonedConfig.module.rules[0].exclude = function (modulePath) {
    return (
      /node_modules/.test(modulePath) &&
      !/node_modules\/@coko\/storybook/.test(modulePath)
    )
  }

  // define aliases so that you don't have to deal with dynamic imports
  clonedConfig.resolve.alias.appPreview = `${appRoot}/.storybook/preview`
  clonedConfig.resolve.alias.theme = `${appRoot}/app/theme`

  return clonedConfig
}
