'use client'

import React, { useId, useState } from 'react'
import Input from '../components/shared/Input';
import Button from '../components/shared/Button';
import Form from '../components/shared/Form';
import { FiPlus } from 'react-icons/fi';
import List from '../components/TodoList/List';
import { Todo } from '../types/Todo';
import { TodoStatus } from '../types/enums';

const TodoList = () => {
  const [input, setInput] = useState('');
  const [todos, setTodos] = useState<Todo[]>([]);
  
  const handleAddTodo = () => {
    if(input.trim() === '') return;
    setTodos([...todos, {id: Date.now(), text: input, status: TodoStatus.ACTIVE}]);
    setInput('');
  }

  const handleDeleteTodo = (id: number | string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  }
  
  const handleUpdateStatus = (id: number | string, status: TodoStatus) => {
    setTodos(todos.map(todo => todo.id === id ? {...todo, status} : todo));
  }

  const handleEditTodo = (id: number | string, text: string) => {
    setTodos(todos.map(todo => todo.id === id ? {...todo, text} : todo));
  }

  return (
    <>
        <Form customClass='flex items-center justify-center gap-2' onSubmit={(e) => {
            e.preventDefault();
            handleAddTodo();
        }}>
            <Input placeholder='Add a new todo' value={input} onChange={(e) => setInput(e.target.value)} customClass='w-full' />
            <Button type='submit' customClass='flex items-center gap-2'>
                <FiPlus className='text-white' size={20} />
                Add
            </Button>
        </Form>
        <div className='max-h-[300px] overflow-y-auto'>
            <List items={todos} onDelete={handleDeleteTodo} onEdit={handleEditTodo} onUpdateStatus={handleUpdateStatus} />
        </div>
        {
            todos.filter((todo) => todo.status === TodoStatus.COMPLETED).length > 0 && (
                <>
                    <h1 className='text-2xl font-bold mt-5'>Task Completed</h1>
                    <div className='flex flex-col gap-4 w-full justify-center items-center pt-5'>
                        {todos.filter((todo) => todo.status === TodoStatus.COMPLETED).map((item,index) => {
                            return (
                                <div key={index} className='p-2 w-full border-solid border border-gray-300 rounded-md'>
                                    <span>{item.text}</span>
                                </div>
                            )
                        })}
                    </div>
                </>
            )
        }
    </>
  )
}

export default TodoList