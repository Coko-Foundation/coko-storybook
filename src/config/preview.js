import React from 'react'
import { createGlobalStyle, ThemeProvider } from 'styled-components'
import { MemoryRouter } from 'react-router-dom'

/*
  -- TO DO --

  Hardcoded theme path is a requirement (unless we override locally)
  We should move theme to the config, so that it can be grabbed from both
  storybook and @coko/client
*/
// eslint-disable-next-line import/no-unresolved
import theme from 'theme' // defined as alias in webpack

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

/*
  Run local preview.js file from app
*/

let extraDecorators = []

try {
  // eslint-disable-next-line import/no-unresolved, global-require
  const preview = require('appPreview') // defined as alias in webpack

  if (preview && preview.decorators) {
    extraDecorators = preview.decorators
  }
} catch (e) {
  // console.error(e)
  console.warn('Local preview.js not found.')
}

const defaultDecorators = [
  Story => (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Story />
    </ThemeProvider>
  ),
  Story => (
    <MemoryRouter>
      <Story />
    </MemoryRouter>
  ),
]

const allDecorators = [...defaultDecorators, ...extraDecorators]

/* eslint-disable import/prefer-default-export */
export const decorators = allDecorators
