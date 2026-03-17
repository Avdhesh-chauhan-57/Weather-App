import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import { useState } from 'react';
export default function SearchBox({ updateInfo }) {
    let [city, setCity] = useState("")
    let [error, setError] = useState(false)
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "a4dce80121c48cc42c67d59d416ba9fc";
    let getWeather = async () => {
        try {
            let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let JsonRes = await response.json();
            let result = {
                city: city,
                temp: JsonRes.main.temp,
                tempMin: JsonRes.main.temp_min,
                temMax: JsonRes.main.temp_max,
                pressure: JsonRes.main.pressure,
                humidity: JsonRes.main.humidity,
                feelsLike: JsonRes.main.feels_like,
                groundLevel: JsonRes.main.grnd_level,
                Weather: JsonRes.weather[0].description

            }
            console.log(result);
            return result;
        } catch (err) {
            throw err;
        }
    }

    let inputChange = (evt) => {
        setCity((evt.target.value))
    }
    let handleSubmit = async (evt) => {
        try {
            evt.preventDefault();
            setError(false); // 🔥 reset before API call
            console.log(city);
            setCity("");
            let update = await getWeather();
            updateInfo(update)
        } catch (err) {
            setError(true)
        }
    }


    return (
        <div >
            <form action="/" onSubmit={handleSubmit}>
                <TextField
                    id="city"
                    label="City Name"
                    variant="outlined"
                    required
                    value={city}
                    onChange={inputChange}
                />
                <br />
                <Button variant="outlined" type='Submit' style={{ marginTop: "10px", marginBottom: "1px" }}>Search </Button>
                {error && <p style={{ color: "red" }}>No such place Exits!</p>}
            </form>
        </div>
    )
}