import React from 'react'
import { useState } from 'react'

const Items = ({addtodo}) => {
     const [item, setItem] = useState("")
     const [description, setDescription] = useState("")
    //  const [date, setDate] = useState("")

     const handleAdd = () => {
        // let date = new Date();
        // console.log(date)
        addtodo(item,date);
        setItem("");
        setDate("");
    }
  return (
    <div>
    
      {/* <input type="text" value={item} placeholder='enter any item 'onChange={(e) => setItem(e.target.value)}/> 
      <textarea type="text" value={description} placeholder='enter any description 'onChange={(e) => setDescription(e.target.value)}/>  */}
      {/* <input type="date" value={date} placeholder="select date"  onChange={e => setDate(e.target.value)}/> */}
      <button onClick={handleAdd}>add</button>
    </div>
  )
}

export default Items
