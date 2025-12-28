import React from 'react';

const AcceptTask = ({data}) =>{

    console.log()
    return(
        <div className=' flex-shrink-0 h-full w-[300px] bg-red-400 rounded-xl '>
                <div className='flex justify-between item-center'>
                    <h3 className='bg-red-600 py-1 px-4 text-sm mt-4 ml-3 rounded'>{data.category}</h3>
                    <h4 className='mt-4 mr-3 text-sm'>{data.date}</h4>
                </div>
                <h2 className='mt-5 text-xl font-semibold'>{data.title}</h2>
                            <p className=' text-sm mt-2'>
                                {data.description}
                            </p>
                
                <div className='flex justify-between mt-4'>
                    <button className='bg-green-500 py-1 px-2 text-sm ml-3 rounded'>Mark As Completed</button>
                    <button className='bg-red-500 py-1 px-2 text-sm mr-2 rounded' >Mark As Failed</button>
                </div>

            </div>
    )
}

export default AcceptTask;