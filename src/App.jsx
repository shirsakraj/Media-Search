import React from 'react'
import { fetchPhotos, fetchVideos } from './api/mediaapi'
import { Route, Routes } from 'react-router'
import HomePage from './pages/HomePage'
import CollectionPage from './pages/CollectionPage'
import Navbar from './components/Navbar'
import { ToastContainer } from 'react-toastify'


const App = () => {
// function getPhotos(){
//  fetchPhotos()

  return (
    <div className=' text-white min-h-screen w-full bg-gray-950'>
      
  <Navbar />    
<Routes>
  <Route  path='/' element={<HomePage />}/>
  <Route path='/collection' element={<CollectionPage />}/>
</Routes>

<ToastContainer />
    </div>


  )
}

export default App
