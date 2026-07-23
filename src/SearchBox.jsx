import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import "./SearchBox.css";
import { useState } from 'react';

export default function SearchBox({ updateInfo }) {
     let[city,setCity] = useState("");
     let[error,setError] = useState(false);
const API_URL=import.meta.env.VITE_WEATHER_API_URL;
const API_KEY=import.meta.env.VITE_WEATHER_API_KEY;

let getWeatherInfo= async () => {
    try{let response= await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    let jsonResponse= await response.json();
    let result = {
        temp: jsonResponse.main.temp,
        temp_min: jsonResponse.main.temp_min,
        temp_max: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        pressure: jsonResponse.main.pressure,
        feels_like: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
}
    console.log(result);
    return result;
}catch(error){
    throw error;
    
}
};
    
let handleChange = (e) => {
    setCity(e.target.value);
}

let handleSubmit = async (e) => {
    try {
    e.preventDefault();
    console.log(city);
    setCity("");
    let newInfo = await getWeatherInfo();
    updateInfo(newInfo);
    }catch(error){  
        setError(true);
    }
}

    return (
        <div className="searchBox">
            <form  onSubmit={handleSubmit}>
                <TextField 
                    id="city-name" 
                    label="City Name" 
                    variant="outlined" 
                    required 
                    value={city}
                    onChange={handleChange}
                />
                <br></br>
                <br></br>
                 <Button variant="contained" type="submit">Search</Button>
                 {error && <p style={{color:"red"}}>Error fetching weather information. Please try again.</p>}
            </form>
        </div>
    )
}
