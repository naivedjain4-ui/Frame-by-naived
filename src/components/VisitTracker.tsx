"use client";
import {useEffect} from "react";
export default function VisitTracker(){useEffect(()=>{if(sessionStorage.getItem("fbn_visit_recorded"))return;sessionStorage.setItem("fbn_visit_recorded","1");fetch("/api/track",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({path:location.pathname})}).catch(()=>{});},[]);return null;}
