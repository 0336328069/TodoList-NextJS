import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    text?: string
    type?: 'button' | 'submit' | 'reset'
    variant?: 'primary' | 'secondary' | 'danger'
    customClass?: string
    children?: React.ReactNode
}

const Button = ({text, children, customClass = "", type = 'button', variant = 'primary', ...restProps}: ButtonProps) => {
  const defaultClasses = `btn btn-${variant}`
  return (
    <button className={`${defaultClasses} ${customClass}`} type={type} {...restProps}>{children ||text}</button>
  )
}

export default Button