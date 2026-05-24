"use client"; 

import "./style.css"; 
import api from "@/api/api"; 
import { useEffect, useState } from "react";
import { ResultCharactersT } from "@/app/types/RicardoYMortirio";
import Paginador from "@/app/components/Paginador";
import CharacterChulangano from "@/app/components/CharacterChulangano";

const CharacterPage = () => {
     
    const [resultCharacter, setResultCharacter] = useState <ResultCharactersT | null> (null); 
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true); 
    const [page, setPage] = useState(1); 

    const fetchCaracter = () => {
        try{
            api.get(`/character?page=${page}&name=${search}`).then((e) =>{
                const {data}: {data: ResultCharactersT} = e; 
                setResultCharacter(data); 
            }).finally(() =>{
                setLoading(false); 
            })
        }
        catch(e){
            alert(String(e)); 
        }
        
    }

    useEffect(() => {
        fetchCaracter(); 
    },[page, search]); 


    if(loading){
        return (<h1>Cargando...</h1>)
    }

    return (
         <div className="CointainerEpisodes">
            <input
                type="text"
                placeholder="Buscar personaje..."
                value={search}
                onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                }}
                className="SearchInput"
            />
            {resultCharacter && resultCharacter.results.map((e) => (<CharacterChulangano key = {e.id} personaje={e}/>))}
            <Paginador next = {!!resultCharacter?.info.next} prev = {!!resultCharacter?.info.prev} page = {page} setPage={(e) => {
                setPage(e); 
            }}/>
        </div>

  
    ); 
}

export default CharacterPage; 