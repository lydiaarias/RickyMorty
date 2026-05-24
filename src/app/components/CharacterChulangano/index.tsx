import { CharacterT } from "@/app/types/RicardoYMortirio";
import "./style.css"; 
import Link from "next/link";

const CharacterChulangano = ({personaje}: {personaje: CharacterT}) => {
    return (
        <Link href = {`/characters/${personaje.id}`} className="ContainerCharacter">
            <img
                src={personaje.image}
                alt={personaje.name}
            />

            <div className="InfoContainer">
                <h1>{personaje.name}</h1>
                <p>{personaje.gender}</p>
                <p>{personaje.status}</p>
                <p>{personaje.origin.name}</p>
            </div>
        </Link>

    )
}

export default CharacterChulangano; 