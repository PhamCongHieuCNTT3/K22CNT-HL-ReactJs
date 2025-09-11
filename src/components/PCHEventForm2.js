import React from 'react'

export default function PCHEventForm2() {
  const eventHandleclick1 = (content) => {
    console.log('====================')
    console.log(content)
    console.log('====================')
  }

  return (
    <div className='alert alert-success'>
      <h2>Event Demo - Function Components - Phạm Công Hiếu</h2>
      <button onClick={() => eventHandleclick1("Phạm Công Hiếu")}>Gọi khi Render</button>
      <button onClick={() => eventHandleclick1("K22CNT3-ReactJs")}>Gọi khi Click</button>
    </div>
  )
}
