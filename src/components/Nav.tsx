"use client";
import {useState} from "react";
import {Menu,X} from "lucide-react";
const links=[["ABOUT","/#about"],["SERVICES","/#services"],["PORTFOLIO","/#portfolio"],["CONTACT","/#contact"]];
export default function Nav(){const [open,setOpen]=useState(false);return <header className="absolute z-30 top-0 left-0 w-full px-6 md:px-12 py-6 flex justify-between items-center text-white"><a href="/" aria-label="Frame By Naived home"><img src="/frame-by-naived-logo.png" alt="Frame By Naived" className="w-32 md:w-40 h-auto"/></a><nav className="hidden md:flex gap-9 eyebrow">{links.map(([t,h])=><a key={t} href={h} className="hover:text-[#c6a66b]">{t}</a>)}</nav><button className="md:hidden" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>{open&&<nav className="absolute top-full left-0 w-full bg-[#101014] p-8 flex flex-col gap-6 eyebrow">{links.map(([t,h])=><a onClick={()=>setOpen(false)} key={t} href={h}>{t}</a>)}</nav>}</header>}
