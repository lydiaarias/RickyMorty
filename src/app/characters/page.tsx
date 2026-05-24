"use client"; 

import "./style.css"; 
import api from "@/api/api"; 
import CharacterChulangano from "../components/CharacterChulangano";
import Paginador from "../components/Paginador";
import { useEffect, useState } from "react";
import { ResultCharactersT } from "../types/RicardoYMortirio";

const CharacterPage = () => {
    const [resultCharacter, setResultCharacter] = useState<ResultCharactersT | null> (null); 
    const [loading, setLoading] = useState(true); 
    const [page, setPage] = useState(1); 

    const fetchCharacters = () => {
        try
        {
            api.get(`/character?page=${page}`).then ((e) => {
                const {data}: {data: ResultCharactersT} = e; 
                setResultCharacter(data); 
            }).finally(() => {
                setLoading(false); 
            })
        }
        catch(e)
        {
            alert(String(e)); 
        }
    }

    useEffect(() => {
        fetchCharacters(); 
    }, [page]); 

    if(loading){
        return(<h1>Cargando...</h1>)
    }

    return (
        <div className="ContainerCharacters">
            {resultCharacter && resultCharacter.results.map((e)=>(<CharacterChulangano key={e.id} personaje={e}/>))}
            <Paginador next={!!resultCharacter?.info.next} prev={!!resultCharacter?.info.prev} page={page} setPage={(e)=>{
                setPage(e);
            }}/>
        </div>
    )
}

export default CharacterPage; 