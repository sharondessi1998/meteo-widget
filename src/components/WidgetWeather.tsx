import { useEffect } from "react";
import { useState } from "react";
import WeatherIcon from "./WeatherIcon";

type WeatherDataType = {
    resolvedAddress: String;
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
        <div className="primo-blocco">
            <div className="temperatura">{weatherData.currentConditions.temp}°</div>
            <div className="luogo">{weatherData.resolvedAddress}</div>
        </div>
        <div className="secondo-blocco">
            <WeatherIcon iconName={weatherData.currentConditions.icon}></WeatherIcon>
        </div>
      
    </div>
}

