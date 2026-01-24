import React, { useEffect, useState } from 'react'
import axios from 'axios'


function Weather() {

  const [country, setCountry] = useState("Loading..")
  const [city, setCity] = useState("Loading..")
  const [time, setTime] = useState("loading..")
  const [condition, setCondition] = useState("loading..")
  const [tempreture, setTempreture] = useState("loading..")
  const [img, setImage]= useState("loading..")
  const [location, setLocation] = useState('')
  const [name, setName] = useState("")


    const report = async ()=>{
            
            const {data} =  await axios(`https://api.weatherapi.com/v1/current.json?key=44084df5f42a4418a4994434250901&q=${location}&aqi=yes`);
             const con = data.location
             const curr = data.current
              console.log(con.name)


             setCountry(con.country)
             setCity(con.region)
             setName(con.name)
             setTime(con.localtime)
             setCondition(curr.condition.text)
             setTempreture(curr.temp_c)
             setImage(curr.condition.icon)
             
}

 
 const getLocation = ()=>{
    navigator.geolocation.getCurrentPosition((position)=>{
      
      const lat = position.coords.latitude
      const long = position.coords.longitude

      // setLati(lat)
      // setLongi(long)
     
       const currentLocationWeather = async()=>{
            
            const {data} =  await axios(`https://api.weatherapi.com/v1/current.json?key=44084df5f42a4418a4994434250901&q=${lat},${long}&aqi=yes`);
             const con = data.location
             const curr = data.current
            
             setCountry(con.country)
             setCity(con.region)
             setName(con.name)
             setTime(con.localtime)
             setCondition(curr.condition.text)
             setTempreture(curr.temp_c)
             setImage(curr.condition.icon)
       }
       currentLocationWeather()
       
    })
 }
 
       useEffect(()=>{
            getLocation();
            console.log('useEffect is running')
       },[])
   
   
  return (
    <div className='flex flex-col bg-gray-500 items-center justify-center gap-4 rounded-2xl p-5'>
   
    <h1 className='bg-white text-3xl p-2 rounded uppercase font-bold text-black' >{country}</h1>
    <h1 className='bg-white text-xl p-1 rounded text-black' >{name},{city}</h1>
    
    <h3 className='bg-white p-3 rounded-full'>{time}</h3>
    <div className='flex flex-col items-center'>
        <img className='h-20' src={img} alt="" />
         <h3 className=' font-semibold text-white'>{condition}</h3>
    </div>
    <h3 className='bg-white p-3 rounded-3xl font-semibold'>{tempreture}</h3>

    <input type="text" placeholder='serch your city' className='border border-white bg-white text-black flex flex-col items-center p-1 rounded' 
    onChange ={function(elem){
       const loca = elem.target.value
      setLocation(loca)
    }}
    />

    <button onClick={report}
     className='bg-white px-4 py-1 rounded active:scale-95 cursor-pointer'
     >search</button>

    
    </div>
  )
}

export default Weather