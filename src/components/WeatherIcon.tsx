import sun from './../assets/sun.svg';
import moon from './../assets/moon.svg';
import cloud from './../assets/cloud.svg';
import cloudsun from './../assets/cloudsun.svg';
import cloudynight from './../assets/cloudynight.svg';
import fog from './../assets/fog.svg';
import rain from './../assets/rain.svg';
import snow from './../assets/snow.svg';
import wind from './../assets/wind.svg';


  function getIconImage(iconName:string) {
    switch (iconName) {
  case "clear-day":
    return <img src={sun} className="icona" alt="React logo" />

  case "clear-night":
    return <img src={moon} className="icona" alt="React logo" />

  case "cloudy":
    return <img src={cloud} className="icona" alt="React logo" />

  case "partly-cloudy-day":
    return <img src={cloudsun} className="icona" alt="React logo" />

  case "partly-cloudy-night":
    return <img src={cloudynight} className="icona" alt="React logo" />

  case "fog":
    return <img src={fog} className="icona" alt="React logo" />

  case "rain":
    return <img src={rain} className="icona" alt="React logo" />

  case "snow":
    return <img src={snow} className="icona" alt="React logo" />

  case "wind":
    return <img src={wind} className="icona" alt="React logo" />
  }
}

type Props = {
    iconName: string;
}

export default function WeatherIcon({iconName}: Props) {
  return getIconImage(iconName)
}
