import { EpisodeT } from "@/app/types/RicardoYMortirio";
import "./style.css"; 

const EpisodeChulangano = ({episodios}: {episodios: EpisodeT}) => {

    return (
        <div className="ContainerEpisodes">
            <div className="InfoContainer">
                <h1>{episodios.name}</h1>
                <p>{episodios.characters}</p>
                <p>{episodios.created}</p>
            </div>
        </div>
    )
}

export default EpisodeChulangano; 