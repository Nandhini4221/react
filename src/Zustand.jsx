import useStore from "./Store/usestore"
export default function Zustand(){

    let {count,increase,decrease}=useStore();  


    return(
        <>
        <h1>{count}</h1>
        <button onClick={increase}>ADD</button>
        <button onClick={decrease}>SUB</button>
        </>
    )
}