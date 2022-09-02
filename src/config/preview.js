/* eslint-disable import/prefer-default-export */

import React from 'react'
import { addDecorator } from '@storybook/react'
import { createGlobalStyle, ThemeProvider } from 'styled-components'
import { MemoryRouter } from 'react-router-dom'
import get from 'lodash/get'

// eslint-disable-next-line import/no-unresolved
import theme from 'theme' // defined as alias in webpack
import lessThemeMapper from './lessThemeMapper'

const GlobalStyle = createGlobalStyle`
  body {
    background-color: ${props => props.theme.colorBackground};
    color: ${props => props.theme.colorText};
    font-family: ${props => props.theme.fontInterface}, sans-serif;
    font-size: ${props => props.theme.fontSizeBase};
    line-height: ${props => props.theme.lineHeightBase};

    * {
      box-sizing: border-box;
    }
  }
`

const LessVariablesRemapper = ({ theme: theTheme }) => {
  if (window.less) {
    const mapper = lessThemeMapper(theTheme)
    window.less.modifyVars(mapper)
  }

  return null
}

addDecorator(Story => (
  <ThemeProvider theme={theme}>
    <GlobalStyle />
    <LessVariablesRemapper theme={theme} />
    <Story />
  </ThemeProvider>
))

addDecorator(Story => (
  <MemoryRouter>
    <Story />
  </MemoryRouter>
))

/*
  Run local preview.js file from app
*/

let previewFileParameters = {}

try {
  // Load ./storybook/preview.js
  // eslint-disable-next-line import/no-unresolved, global-require
  const preview = require('appPreview') // defined as alias in webpack

  // Grab and re-export the parameters object if it exists
  const params = get(preview, 'parameters')
  if (params) previewFileParameters = params
} catch (e) {
  console.error(e)
}

const parameters = previewFileParameters

export { parameters }
