import React from 'react'
import PropTypes from 'prop-types'
import { th } from '@coko/client'
import { Button as AntButton } from 'antd'
import styled from 'styled-components'

const StyledButton = styled(AntButton)`
  background-color: ${th('colorPrimary')};
  color: ${th('colorTextReverse')};
`

const Button = props => {
  const { children, onClick } = props
  return <StyledButton onClick={onClick}>{children}</StyledButton>
}

Button.propTypes = {
  children: PropTypes.string.isRequired,
  onClick: PropTypes.func,
}

Button.defaultProps = {
  onClick: () => {
    console.log('click click')
  },
}

export const PrimaryButton = () => {
  return <Button>Click me</Button>
}

export default {
  component: Button,
  title: 'Button',
}
