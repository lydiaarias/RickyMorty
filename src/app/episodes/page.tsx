"use client"; 

import "./style.css";
import api from "@/api/api";
import EpisodeChulangano from "../components/EpisodeChulangano";
import Paginador from "../components/Paginador";
import { ResultEpisodesT } from "../types/RicardoYMortirio";
import { useState, useEffect } from "react";
import { ST } from "next/dist/shared/lib/utils";

const EpisodesPage = () => {

    const [resultEpisode, setResultEpisode] = useState<ResultEpisodesT | null> (null); 
    const [loading, setLoading] = useState(true); 
    const [page, setPage] = useState(1); 
    
    const fetchEpisodes = () => {
        try{
            api.get(`/episode?page=${page}`).then((e) =>{
                const {data}: {data: ResultEpisodesT} = e; 
                setResultEpisode(data); 
            }).finally(() => {
                setLoading(false); 
            })
        }
        catch(e){
            alert(String(e)); 
        }
    }

    useEffect(() => {
        fetchEpisodes(); 
    }, [page]); 

    if(loading){
        return (<h1>Cargando...</h1>)
    }

    return (
        <div className="CointainerEpisodes">
            {resultEpisode && resultEpisode.results.map((e) => (<EpisodeChulangano key = {e.id} episodios={e}/>))}
            <Paginador next = {!!resultEpisode?.info.next} prev = {!!resultEpisode?.info.prev} page = {page} setPage={(e) => {
                setPage(e); 
            }}/>
        </div>
    )
}

export default EpisodesPage; 