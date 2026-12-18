import { MessageCircle } from "lucide-react";
const msg="Hello Frame By Naived! I came across your website and would like to enquire about your photography and cinematography services.";
export default function WhatsApp(){const number=process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"919691431971";return <a aria-label="Chat on WhatsApp" target="_blank" rel="noreferrer" href={`https://wa.me/${number}?text=${encodeURIComponent(msg)}`} className="fixed z-40 bottom-6 right-6 rounded-full bg-[#c6a66b] text-[#101014] p-4 shadow-xl"><MessageCircle size={22}/></a>}
