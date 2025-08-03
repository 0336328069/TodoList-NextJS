import React, { useState } from 'react'
import Button from '../shared/Button'
import { FiCheck, FiEdit, FiTrash } from 'react-icons/fi'
import { Todo } from '@/app/types/Todo'
import { TodoStatus } from '@/app/types/enums'
import Input from '../shared/Input'
import Form from '../shared/Form'

interface ItemProps {
    item: Todo
    onDelete: (id: number | string) => void
    onEdit: (id: number | string, text: string) => void
    onUpdateStatus: (id: number | string, status: TodoStatus) => void
    [key: string]: any
}

const Item = ({item, onDelete, onEdit, onUpdateStatus, ...restProps}: ItemProps) => {
    const [isEditing, setIsEditing] = useState(false);
    const [input, setInput] = useState(item.text);
    return (
        <li className={`flex justify-between items-center w-full p-2 border-solid border border-gray-300 rounded-md`} {...restProps}>
            {isEditing ? (
                <Form customClass='flex items-center gap-2 w-full' onSubmit={(e) => {
                    e.preventDefault();
                    onEdit(item.id, input);
                    setIsEditing(false);
                }}>
                    <Input placeholder='Update task' value={input} onChange={(e) => setInput(e.target.value)} customClass='w-full' />
                    <Button type='submit'>
                        <FiCheck size={20} />
                    </Button>
                </Form>
            ) : (
                <span>{input}</span>
            )}
            {item.status === TodoStatus.ACTIVE && !isEditing ? (<div className='flex gap-2 text-white'>
                <Button onClick={() => onUpdateStatus(item.id, TodoStatus.COMPLETED)}>
                    <FiCheck size={20} />
                </Button>
                <Button onClick={() => setIsEditing(true)}>
                    <FiEdit size={20} />
                </Button>
                <Button onClick={() => onDelete(item.id)}>
                    <FiTrash size={20} />
                </Button>
            </div>) : null}
        </li>
    )
}

export default Item