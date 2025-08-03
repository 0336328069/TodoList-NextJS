import React from 'react'

interface FormProps {
    children: React.ReactNode
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
    customClass?: string
    [key: string]: any
}

const Form = ({ children, onSubmit, customClass = "", ...restProps }: FormProps) => {
    return (
        <form onSubmit={onSubmit} className={`${customClass}`} {...restProps}>
            {children}
        </form>
    )
}

export default Form