import { LocationT } from "@/app/types/RicardoYMortirio";
import "./style.css"

const LocationChulangana = ({lugares}: {lugares: LocationT}) => {
    return (
        <div className="CointainerLocations">
            <div className="InfoContainer">
                <h1>{lugares.name}</h1>
                <p>{lugares.dimension}</p>
                <p>{lugares.type}</p>
            </div>
        </div>
    )
}

export default LocationChulangana; 