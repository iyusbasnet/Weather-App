// import { useState } from "react";
// function App() {
//   const [inputValue, setInputValue] = useState("");
//   const [weatherData, setWeatherData] = useState(null);
//   const apikey = import.meta.env.VITE_WEATHER_API;
//   const fetchWeatherData = async () => {
//     const fetchWeather = fetch(
//       `https://api.openweathermap.org/data/2.5/weather?q=${inputValue}&appid=${apikey}`,
//     );
//     const weatherData = await fetchWeather;
//     const weatherJson = await weatherData.json();
//     setWeatherData(weatherData);
//     console.log("Weather Data:", weatherJson);
//   };

//   return (
//     <div
//       style={{
//         height: "100%",
//         width: "100%",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         flexDirection: "column",
//         textAlign: "center",
//       }}
//     >
//       <h1>Weather App</h1>
//       <p>Enter a city name to get the current weather information.</p>
//       <div
//         style={{
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           gap: "4px",
//         }}
//       >
//         <input
//           type="text"
//           value={inputValue}
//           onChange={(e) => setInputValue(e.target.value)}
//           placeholder="City name"
//         />

//         <button onClick={fetchWeatherData}>Search</button>
//         <p>Temperature:{weatherData.main.temp}</p>
//         {weatherData !== null ? (
//           <div>
//             <p>Temperature:{weatherData.main.temp} k</p>
//           </div>
//         ) : (
//           <p>Haha</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;
import { use, useState } from "react";

function App() {
  const [inputValue, setInputValue] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const apiKey = import.meta.env.VITE_WEATHER_API;

  const fetchWeatherData = async () => {
    const fetchWeather = fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${inputValue}&appid=${apiKey}`,
    );
    const weatherData = await fetchWeather;
    const weatherDataJson = await weatherData.json();
    setWeatherData(weatherDataJson);
    console.log("Weather Data JSON:", weatherDataJson);
  };

  const convertTemp = (currTemp) => {
    return currTemp - 273.15;
  };

  return (
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        textAlign: "center",
      }}
    >
      <h1>Weather App</h1>
      <p>Enter a city name to get the current weather information.</p>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "4px",
        }}
      >
        <input
          type="text"
          onChange={(e) => {
            setInputValue(e.target.value);
            console.log("inputValue: ", inputValue);
          }}
          placeholder="City name"
        />
        <button onClick={fetchWeatherData}>Search</button>
      </div>
      {weatherData !== null ? (
        
        <div>
          <p>Temperature: {convertTemp(weatherData.main.temp)}</p>
        </div>
      ) : (
        <>default</>
      )}
    </div>
  );
}

export default App;
