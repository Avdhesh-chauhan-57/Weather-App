import SearchBox from './searchBox'
import InfoBox from './InfoBox'
import { useState } from 'react'
export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState({
        city: "Sultanpur",
        feelsLike: 34.4,
        humidity: 328,
        temp: 45,
        tempMin: 45,
        tempMax: 55,
        weather: "cloudy",
        pressure: 4957,
        groundLevel: 4545
    })
    let updateInfo = (result) => {
        setWeatherInfo(result)
    }
    return (
        <div>
            <h2>Weather App</h2>
            < SearchBox updateInfo={updateInfo} />
            < InfoBox Info={weatherInfo} />
        </div>
    )
}