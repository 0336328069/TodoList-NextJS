import React from 'react'

interface InputProps {
    placeholder: string
    value: string
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
    customClass?: string
    variant?: 'primary' | 'secondary' | 'danger'
}

const Input = ({ placeholder, value, onChange, customClass = "", variant = "primary", ...restProps }: InputProps) => {
    const defaultClasses = `input input-${variant}`
    return (
        <input type="text" placeholder={placeholder} value={value} onChange={onChange} className={`${defaultClasses} ${customClass}`} {...restProps} />
    )
}

export default Input