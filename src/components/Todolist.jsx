import React, { useState } from 'react'
import { RiDeleteBin5Line } from "react-icons/ri";
import { BiSolidMessageEdit } from "react-icons/bi";
import { toast } from 'react-toastify';

const Todolist = ({value , toDoList, indexNumber,  setToDoList, onEdit}) => {


    function RemoveItem(){
        let removedItem = toDoList.filter((item, index)=>{
            return  index !=indexNumber
        })
         setToDoList(removedItem)
         toast.success("Todo Deleted Successfully...")
    }

    
  return (
        <div className='w-full ' >
            <div className='relative hover:scale-101 transition mb-5 cursor-pointer bg-white flex m-auto items-center w-[95%] md:w-[80%] border px-5 py-10 md:p-5 text-xl border-blue-950 outline-none shadow-md shadow-blue-900 min-h-12.5 rounded-md pr-16 wrap-break-word'>
           <span className='font-bold text-2xl mr-4'>{indexNumber+1}.</span>{value}
           <div className='flex flex-col gap-8'>
           <BiSolidMessageEdit onClick={()=> onEdit(indexNumber)} className='w-7.5 h-7.5 absolute right-2 top-1  cursor-pointer hover:scale-110 transition text-blue-900'/>
            <RiDeleteBin5Line onClick={RemoveItem} className='w-6.25 h-6.25 absolute right-2 bottom-1 cursor-pointer hover:scale-110 transition text-red-700'/>
           </div>
            </div>
        </div>
  )
}

export default Todolist




