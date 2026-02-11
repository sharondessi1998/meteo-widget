import { Fragment } from "react/jsx-runtime";
import WeatherIcon from "./WeatherIcon";

type Props = {
    temperature: number;
    icon: string;
    address: string;
}

export default function WeatherCurrentDay({temperature,icon,address}: Props) {
  return (<Fragment>
  <div className="primo-blocco">
            <div className="temperatura">{temperature}°</div>
            <div className="luogo">{address}</div>
        </div>
        <div className="secondo-blocco">
            <WeatherIcon iconName={icon}></WeatherIcon>
        </div>
        </Fragment>)
}