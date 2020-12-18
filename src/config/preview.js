import React from 'react'
import { addDecorator } from '@storybook/react'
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

addDecorator(storyFn => (
  <ThemeProvider theme={theme}>
    <>
      <GlobalStyle />
      {storyFn()}
    </>
  </ThemeProvider>
))

addDecorator(storyFn => <MemoryRouter>{storyFn()}</MemoryRouter>)

/*
  Run local preview.js file from app
*/

try {
  // eslint-disable-next-line import/no-unresolved, global-require
  require('appPreview') // defined as alias in webpack
} catch (e) {
  // console.error(e)
  console.warn('Local preview.js not found.')
}
