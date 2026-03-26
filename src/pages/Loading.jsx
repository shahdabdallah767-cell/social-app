import React from 'react'
import { BeatLoader } from 'react-spinners'



export default function Loading() {
  return (
    <div className='h-screen flex justify-center items-center'>
      <BeatLoader color='#495A66'/>
    </div>
  )
}
