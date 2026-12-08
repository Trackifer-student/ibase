import { useEffect, useState } from 'react'
import { secondsUntil } from '../utils/interviewTimer.js'
export default function InterviewClock({seconds=120,active=true}) {
 const [deadline,setDeadline]=useState(()=>Date.now()+seconds*1000),[remaining,setRemaining]=useState(seconds),[running,setRunning]=useState(true)
 useEffect(()=>{if(!running||!active)return;const timer=setInterval(()=>setRemaining(secondsUntil(deadline)),250);return()=>clearInterval(timer)},[deadline,running,active])
 const toggle=()=>{if(running){setRemaining(secondsUntil(deadline));setRunning(false)}else{setDeadline(Date.now()+remaining*1000);setRunning(true)}}
 return <section className="interview-clock" aria-label="Question timer"><strong>{Math.floor(remaining/60)}:{String(remaining%60).padStart(2,'0')}</strong><span>{!active?'Review phase':remaining===0?'Time reached: finish your thought, then reveal the rubric.':running?'Answer aloud or type before revealing.':'Paused'}</span>{active&&remaining>0&&<button onClick={toggle}>{running?'Pause timer':'Resume timer'}</button>}<p>Timer is for pacing, not grading. The question and your answer stay available when time runs out.</p></section>
}
