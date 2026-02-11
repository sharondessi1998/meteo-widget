import { useEffect } from "react";
import { useState } from "react";
import WeatherIcon from "./WeatherIcon";
import WeatherCurrentDay from "./WeatherCurrentDay";

type WeatherDataType = {
    resolvedAddress: string;
    currentConditions: WeatherDataCurrentConditions;
}

type WeatherDataCurrentConditions ={
    temp: number;
    icon: string;
}

type Props = {
    location: string;
}

export default function WidgetWeather({location}: Props) {

    const [weatherData, setPosts] = useState<WeatherDataType | undefined>(undefined);

    useEffect(() => {
        fetch('https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/'+location+'?unitGroup=metric&include=days,hours,alerts,current&key=BEYE3ZW9CWVABWSLDK846SQN7&contentType=json')
            .then(response => response.json())
            .then(data => {
                console.log("weather", data);
                setPosts(data);
            })
    },[location]);

    if(weatherData == undefined){
        return null;
    }

    return <div className="rettangolo-smussato">

        <WeatherCurrentDay temperature={weatherData.currentConditions.temp}
         icon={weatherData.currentConditions.icon}
         address={weatherData.resolvedAddress}></WeatherCurrentDay>
         
      
    </div>
}

