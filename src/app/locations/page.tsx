"use client"; 

import "./style.css"; 
import api from "@/api/api"; 
import LocationChulangana from "../components/LocationChulangana";
import Paginador from "../components/Paginador";
import { useEffect, useState } from "react";    
import { ResultLocationsT } from "../types/RicardoYMortirio";

const LocationPage = () => {
    const [resultLocation, setResultLocation] = useState<ResultLocationsT | null> (null); 
    const [loading, setLoading] = useState(true); 
    const [page, setPage] = useState(1); 

    const fetchLocation = () => {
        try{
            api.get(`/location?page=${page}`).then((e) => {
                const {data}: {data: ResultLocationsT} = e; 
                setResultLocation(data)
            }).finally(() => {
                setLoading(false); 
            }) 
        }
        catch(e){
            alert(String(e));
        }
    }

    useEffect(() => {
        fetchLocation(); 
    },  [page]);

    if(loading)
    {
        return (<h1>Cragando...</h1>)
    }

    return (
        <div className="ContainerLocations">
            {resultLocation && resultLocation.results.map((e)=>(<LocationChulangana key={e.id} lugares={e}/>))}
            <Paginador next = {!!resultLocation?.info.next} prev = {!!resultLocation?.info.prev} page = {page} setPage={(e) => {
                setPage(e); 
            }}/>
        </div>
    )
}

export default LocationPage; 