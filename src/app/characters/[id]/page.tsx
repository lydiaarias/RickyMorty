"use client";

import "./style.css";
import api from "@/api/api";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { CharacterT } from "@/app/types/RicardoYMortirio";

const CharacterDetailPage = () => {

    const { id } = useParams<{ id: string }>();
    const [character, setCharacter] = useState<CharacterT | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchCharacter = () => {

        try {

            api.get(`/character/${id}`)
                .then((e) => {

                    const { data }: { data: CharacterT } = e;

                    setCharacter(data);

                })
                .finally(() => {

                    setLoading(false);

                });

        }
        catch (e) {

            alert(String(e));

        }
    };

    useEffect(() => {

        fetchCharacter();

    }, [id]);

    if (loading) {
        return <h1>Cargando...</h1>;
    }

    if (!character) {
        return <h1>Personaje no encontrado</h1>;
    }

    return (

        <div className="ContainerCharacterDetail">

            <img
                src={character.image}
                alt={character.name}
            />

            <div className="CharacterDetailInfo">

                <h1>{character.name}</h1>

                <p>
                    <strong>ID:</strong> {character.id}
                </p>

                <p>
                    <strong>Status:</strong> {character.status}
                </p>

                <p>
                    <strong>Species:</strong> {character.species}
                </p>

                <p>
                    <strong>Gender:</strong> {character.gender}
                </p>

                <p>
                    <strong>Type:</strong> {character.type || "Sin tipo"}
                </p>

                <p>
                    <strong>Origin:</strong> {character.origin.name}
                </p>

                <p>
                    <strong>Location:</strong> {character.location.name}
                </p>

                <p>
                    <strong>Created:</strong> {character.created}
                </p>

                <div className="EpisodesContainer">

                    <h2>Episodios</h2>

                    <ul>

                        {character.episode.map((episode) => (

                            <li key={episode}>
                                Episodio {episode.split("/").pop()}
                            </li>

                        ))}

                    </ul>

                </div>

            </div>

        </div>

    );
};

export default CharacterDetailPage;