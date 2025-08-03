import React from 'react'

const layout = ({children}: {children: React.ReactNode}) => {
  return (
    <>
        <div className="py-10">
            <h1 className='text-5xl font-bold text-center w-full'>Todo List</h1>
            <main className='max-w-[800px] mx-auto pt-4'>
                {children}
            </main>
        </div>
    </>
  )
}

export default layout