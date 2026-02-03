import React, {useRef, useState} from 'react'
import video from "../assets/video.mp4"

const UseRefEx = () => {
    const[play, setPlay] = useState(true);
    let videoRef = useRef();
    console.log(videoRef);
    let playORpause = () => {
        if(play==true){
            videoRef.current.play();
            setPlay(false);
            console.log(play);
        }else{
            videoRef.current.pause();
            setPlay(true);

            console.log(play);
        }
    }
  return (
    <div id = "demo">
      <video ref={videoRef} src={video} width="400" height="300" controls></video>
      <button onClick={playORpause}>{play ? "Pause" : "Play"}</button>
    </div>
  )
}

export default UseRefEx
