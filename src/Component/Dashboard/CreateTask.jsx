import React, { useState } from 'react';


const CreateTask = () => {
  

  const[taskTitle ,setTaskTitle] = useState('')
  const[taskDescription,setTaskDescription] = useState('')
  const[taskDate,settaskDate] = useState('')
  const[assignto ,setAssignto] = useState('')
  const[category,setCategory]=useState('')

  const[NewTask ,setNewTask] = useState({})

  const submitHandler = (e)=>{
    e.preventDefault()

    setNewTask({taskTitle,taskDescription,taskDate,category,active:false,newTask:true,failed:false,completed:false})
   
    const data =JSON.parse( localStorage.getItem('employees'))
    data.forEach(function(elem){
     if (assignto == elem.firstName){
      elem.tasks.push(NewTask)

     
     }
    })

    localStorage.setItem('employees',JSON.stringify(data))

    setAssignto('')
    setCategory('')
    settaskDate('')
    setTaskDescription('')
    setTaskTitle('')
    
  }

  return (
    <div className=" bg-black flex items-start justify-center mt-5 px-10">
      
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className="w-full max-w-6xl flex gap-10">

        {/* Left Section */}
        <div className="w-1/2 space-y-5">
          
          <div>
            <label className="text-gray-300 block mb-1">Task Title</label>
            <input
              value={taskTitle}
              onChange={(e)=>{
                setTaskTitle(e.target.value)
              }}
              type="text"
              placeholder="Make a UI design"
              className="w-full bg-[#1a1a1a] border border-gray-600 rounded-md px-4 py-2 text-white outline-none"
            />
          </div>

          <div>
            <label className="text-gray-300 block mb-1">Date</label>
            <input
              value={taskDate}
              onChange={(e)=>{
                settaskDate(e.target.value)
              }}
              type="date"
              className="w-full bg-[#1a1a1a] border border-gray-600 rounded-md px-4 py-2 text-white outline-none"
            />
          </div>

          <div>
            <label className="text-gray-300 block mb-1">Assign to</label>
            <input
              value={assignto}
              onChange={(e)=>{
                setAssignto(e.target.value)
              }}
              type="text"
              placeholder="employee name"
              className="w-full bg-[#1a1a1a] border border-gray-600 rounded-md px-4 py-2 text-white outline-none"
            />
          </div>

          <div>
            <label className="text-gray-300 block mb-1">Category</label>
            <input
              value={category}
              onChange={(e)=>{
                setCategory(e.target.value)
              }}
              type="text"
              placeholder="design, dev, etc"
              className="w-full bg-[#1a1a1a] border border-gray-600 rounded-md px-4 py-2 text-white outline-none"
            />
          </div>

        </div>

        {/* Right Section */}
        <div className="w-1/2 space-y-4">
          
          <div>
            <label className="text-gray-300 block mb-1">Description</label>
            <textarea
              value={taskDescription}
              onChange={(e)=>{
                setTaskDescription(e.target.value)
              }}
              rows="10"
              className="w-full bg-[#1a1a1a] border border-gray-600 rounded-md px-4 py-3 text-white outline-none resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-500 text-black font-semibold py-3 rounded-md hover:bg-emerald-400 transition"
          >
            Create Task
          </button>

        </div>

      </form>
    </div>
  );
};

export default CreateTask;


