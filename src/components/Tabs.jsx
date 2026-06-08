import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice'

const Tabs = () => {
    const tabs=['photos', 'videos']

    const dispatch = useDispatch()
    const activeTab= useSelector((state)=>state.search.activeTab);
    // console.log("Current activeTab:", activeTab);
  return (
    <div className='flex gap-5 p-10'>
        {tabs.map(function(elem,idx){
            return( <button 
                 key={idx}  
                 onClick={()=>
                // console.log("clicked :",elem);
                dispatch(setActiveTabs(elem))
            }className={activeTab===elem ? "bg-blue-800 px-5 py-2 rounded transition":"bg-gray-600 px-5 py-2 rounded transition"}>{elem}
            </button>)
        })}
    </div>
  )
}

export default Tabs
