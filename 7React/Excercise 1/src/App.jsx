import { useEffect, useState } from 'react'
import './App.css'
import Navbar from './Components/navBar'
import Card from './Components/card';

function App() {
    const [data, setdata] = useState([]);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/posts")
                const json = await response.json();
                setdata(json)
            } catch(error){
                console.error(error)
            }
        }
        fetchData();
    }, [])

    return (
        <>
            <Navbar />
            <div className="cards">
                {data.map(datas => {
                    return (
                        <Card key={datas.id} data={datas} />
                    )
                })}
            </div>

        </>
    )
}

export default App