// Portfolio-only visual demonstration. No data collection, network request, email, or form submission.
import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "./Eyebrow";
import type { Language } from "@/lib/site";
export function ContactSection({language,eyebrow}:{language:Language;eyebrow?:string}) {
 const es=language==="es"; const [open,setOpen]=useState(false);
 return <section id="portfolio-demo" className="mx-auto max-w-6xl px-5 py-20"><Eyebrow>{eyebrow ?? (es?"Contacto":"Contact")}</Eyebrow>
 <h2 className="mt-4 text-4xl text-primary-deep">{es?"Opciones de contacto":"Contact options"}</h2>
 <p className="mt-4">{es?"Demostración sin datos ni servicios activos.":"Standalone demonstration: all appointment, portal, inquiry, and messaging services are disabled."}</p>
 <div className="mt-8 grid gap-4 sm:grid-cols-3">{(es?["Llamar","Reservar cita","Portal del paciente"]:["Call the office","Schedule an appointment","Patient portal"]).map(label=><div key={label} className="rounded-xl border p-6"><h3>{label}</h3><Button disabled className="mt-4">{es?"Desactivado":"Disabled"}</Button></div>)}</div>
 <div className="mt-6 rounded-xl border p-6"><div className="flex gap-2"><ShieldCheck aria-hidden/><strong>{es?"Consulta general":"General inquiry"}</strong></div><p className="mt-2">{es?"No incluya información médica ni personal.":"Never enter patient or personal information. This demo does not accept submissions."}</p><Button className="mt-4" onClick={()=>setOpen(x=>!x)} aria-expanded={open}>{es?"Ver ejemplo":"Inspect demo"}</Button>{open&&<p role="status" className="mt-4">{es?"No se han recopilado datos.":"Demo only — no data collected."}</p>}</div></section>;
}