import React from 'react'
import { useDispatch } from 'react-redux';
import { removeCollection } from '../redux/features/collectionSlice';
const collectionCard = ({item }) => {

const dispatch= useDispatch()

const handleRemoveCollection=(item)=>{
  dispatch(removeCollection(item.id))
}

  return (
  <div className='w-[18vw] h-80 bg-white relative rounded-xl overflow-hidden'>
       <a target='-blank' className='h-full' href={item.url}>
         {item.type=='photo'?<img className='h-full w-full object-cover object-center' src={item.src} alt="" />:''}
         {item.type=='video'?<video className='h-full w-full object-cover object-center' autoPlay loop muted src={item.src}></video>:''}
       </a>

      <div id='bottom' className='flex gap-3 justify-start items-center absolute bottom-0 text-white w-full px-4 py-6 '>
        <h2 className='text-lg font-semibold capitalize overflow-hidden h-14'>{item.title}</h2>
        <button onClick={()=>{
           handleRemoveCollection(item);
           
        }}
        className='bg-indigo-600 text-white rounded px-3 py-2 font-medium cursor-pointer active:scale-95'>Remove</button>
      </div>
    </div>
  )
}

export default collectionCard
