import "./App.css";
import Effects from "./layouteffect";
import Count from "./task";
import Usestate from "./usestate";
import Effect from "./useeffect";
import Useeffects from "./layouteffect";
import Task1 from "./task1";
import Dashboard from "./theme";
import Cart from "./shoping";
import Pop from "./task2";
import VideoPlayer from "./task3";
import VideoPlayers from "./task5";
import VolumeControl from "./task8";
import AudioPlayers from "./task9";
import HoverVideo from "./task7";
import Reducer from "./reduce";
import Memo from "./Usememo";
import AudioPlayer from "./task9";
import Callback from "./Usecallback";
import Custom from "./toggle";
import Themes from "./dark";
import Offline from "./offline";
import Prev1 from "./prev1";
import Usedeb from "./useDeb";
import LoginForm from "./control"
import Form from "./form";
import {Routes,Route} from "react-router-dom"
import Zustand from "./Zustand";
import CounterA from "./zustands"



function App() {
  let overall = {
    name: "Nandhini",
    age: 20,
    course: "Mern Stack",
  };

  return (
    <>
      {/* <Count /> */}
      {/* <Usestate/> */}
      {/* <Effect/> */}
      {/* <Useeffects/> */}
      {/* <Task1/> */}
      {/* <Cart/> */}
      {/* <Pop name={overall} />  */}
      {/* <Pop course ={course}/> */}
      {/* <VideoPlayers/> */}
      {/* <AudioPlayers/> */}
      {/* <HoverVideo/> */}
      {/* <AudioPlayer/> */}
      {/* <Reducer/> */}
      {/* <Memo/> */} 
      {/* <Callback/> */}
      {/* <Dashboard/> */}
      {/* <VideoPlayer/> */}
      {/* <VolumeControl /> */}
      {/* <Custom/> */}
      {/* <Themes/> */}
      {/* < Offline/> */}
      {/* <Prev1/> */}
      {/* <Usedeb /> */}
      {/* <LoginForm/> */}
      {/* <Form/> */}
      {/* <Routes>
        <Route index path="/" element={<Count/>}/>
        <Route path="/form" element={<Form/>}/>
        <Route path="/videoplayer" element ={<VideoPlayers/>}/>
        <Route path ="/theme" element ={<Themes/>}/>
        <Route path = "/dashboard" element ={<Dashboard/>}/>
        <Route path="/offline" element ={<Offline/>}/>
      </Routes>  */}
      {/* <Zustand/> */}
      <CounterA/>
    </>
  );
}
export default App;
