import React from 'react';

const NewTask =({data})=>{
    return(
         <div className=' flex-shrink-0 h-full w-[300px] bg-blue-400 rounded-xl '>
                <div className='flex justify-between item-center'>
                    <h3 className='bg-red-600 py-1 px-4 text-sm mt-4 ml-3 rounded'>{data.category}</h3>
                    <h4 className='mt-4 mr-3 text-sm'>{data.date}</h4>
                </div>
                <h2 className='mt-5 text-xl font-semibold'>{data.title}</h2>
                            <p className=' text-sm mt-2'>
                                {data.description}
                                </p>

                <div className='mt-4'>
                    <button className='bg-blue-900 py-1 px-2 text-sm ml-3 rounded'>Accept Task</button>
                </div>
            </div>
    )
}

export default NewTask;