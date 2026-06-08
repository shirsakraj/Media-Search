import React from 'react'
import { useDispatch } from 'react-redux'
import { addCollection, addedToast } from '../redux/features/collectionSlice'

const ResultCard = ({item}) => {  //(props)


 const dispatch=useDispatch()
const addToCollection=(item)=>{
    // const oldData=JSON.parse(localStorage.getItem('collection')) || [] ;
    // // console.log(oldData);
    // const newData=[...oldData,item]
    // // console.log(newData);
    
    // localStorage.setItem('collection',JSON.stringify(newData))
    dispatch(addCollection(item))
    dispatch(addedToast())
    
    
}

  return (
    <div className='w-[18vw] h-80 bg-white relative rounded-xl overflow-hidden'>
       <a target='-blank' className='h-full' href={item.url}>
         {item.type=='photo'?<img className='h-full w-full object-cover object-center' src={item.src} alt="" />:''}
         {item.type=='video'?<video className='h-full w-full object-cover object-center' autoPlay loop muted src={item.src}></video>:''}
       </a>

      <div id='bottom' className='flex gap-3 justify-between items-center absolute bottom-0 text-white w-full px-4 py-6 '>
        <h2 className='text-lg font-semibold capitalize overflow-hidden h-14'>{item.title}</h2>
        <button onClick={()=>{
            addToCollection(item)
        }}
        className='bg-indigo-600 text-white rounded px-3 py-2 font-medium cursor-pointer active:scale-95'>Save</button>
      </div>
    </div>
  )
}

export default ResultCard
