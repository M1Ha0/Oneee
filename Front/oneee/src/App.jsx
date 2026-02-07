import { useState,useEffect } from 'react'
import axios from 'axios'
import './App.css'


function App() {
  const [data, setData] = useState([])
  useEffect(()=>{
    axios.get('http://localhost:3001/api/main')
    .then(response => { 
      setData(response.data)
    })
    .catch(error => { 
      console.error("Error",error)
    })
  }, [])


  
const onDelete = async(itemId)=>{
  try{
    await axios.delete(`http://localhost:3001/api/delete/${itemId}`);
    setData(prev=>prev.filter(item=>item.id !== Number(itemId)));
  }catch(error){
    console.error('Ошибка:', error.response?.status, error.response?.data);
  }
}
  return (
    <>

    <div>
        {data.map((index)=>(
          <div key={index}> 
              <ul>
                <li>{index.id}</li>
                <li>{index.usermail}</li>
                <button onClick={()=> onDelete(index.id)}>Удалить</button>
              </ul>
          </div>
        ))}
    </div>
    </>
  )
}

export default App