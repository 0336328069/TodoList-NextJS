import React from 'react'
import Item from './Item'
import { Todo } from '@/app/types/Todo'
import { TodoStatus } from '@/app/types/enums'

interface ListProps {
    items: Todo[]
    onDelete: (id: number | string) => void
    onEdit: (id: number | string, text: string) => void
    onUpdateStatus: (id: number | string, status: TodoStatus) => void
}

const List = ({items, onDelete, onEdit, onUpdateStatus, ...restProps}: ListProps) => {
    return (
        <ul className='flex flex-col gap-2 pt-5' {...restProps}>
            {items.filter((item) => item.status === TodoStatus.ACTIVE).map((item, index) => {
                return (
                    <Item key={item.id} item={item} onDelete={onDelete} onEdit={onEdit} onUpdateStatus={onUpdateStatus} />
                )
            })}
        </ul>
    )
}

export default List