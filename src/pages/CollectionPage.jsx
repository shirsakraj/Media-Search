import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CollectionCard from '../components/CollectionCard'
import { clearCollection } from '../redux/features/collectionSlice'
const CollectionPage = () => {
  const collection= useSelector(state =>state.collection.items)
  const dispatch= useDispatch()

  const clearAll=()=>{
    dispatch(clearCollection())

  }
  return (
    <div className='overflow-auto px-10 py-6'>
      {collection.length>0 ? <div className='flex justify-between mb-6'>
      <h2 className='text-xl font-medium'>
       Your Collections
      </h2>
      <button onClick={()=>{
        clearAll()
      }} className='bg-red-600 active:scale-95 px-5 py-2 text-base font-medium rounded transition cursor-pointer'>Clear Collection</button>
      </div> : <h2 className='text-gray-300 text-center text-xl font-medium'>
       Collection is empty
      </h2>}
     
      <div className='flex justify-between flex-wrap gap-6 overflow-auto px-10 py-6'>
      {collection.map((item,idx)=>{
        return <div key={idx}>
          <CollectionCard item={item} />
        </div>
      })}
    </div>
    </div>
  )
}

export default CollectionPage
