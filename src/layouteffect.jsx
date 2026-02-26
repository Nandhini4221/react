import { useEffect, useLayoutEffect } from "react"

export default function Useeffect(){

    useEffect(()=>{
        console.log("useEffect")
    },[])

    useLayoutEffect(()=>{
        console.log("useLayoutEffect")
    },[])
    
    return(
        <>
        <h1>UseEffect/UseLayoutEffect</h1>
        </>
    )
}