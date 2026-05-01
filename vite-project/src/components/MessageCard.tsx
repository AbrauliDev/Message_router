import { MessageInput } from "./MessageInput.tsx";
import { RepeatSelector } from "./repetearSelector.tsx";
import { ActionButton } from "./buttonSubmit.tsx";
import React, { useState } from "react";
import { ENV } from "../config/env.ts";
//import { ScrollInfinite } from "./ScrollInfinite.tsx";



export const MessageCard = () => {
const [repeats,setRepeats] = useState(1)
  const [text,setText] = useState("")
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit =  async (e : React.FormEvent) => {
    e.preventDefault()
    //Llamada al metodo para la API
    fetchAPI();
  };
  const fetchAPI = async () => {
    setIsLoading(true)
    try {
    const response = await fetch(ENV.API_URL, {
    method: 'POST', 
    headers: {
      'Content-Type': 'application/json',
     
    },
    body: JSON.stringify({
      message: text,
      iterations: repeats,
      timestamp: new Date().toISOString()
    }),
    });
    
   const data = await response.json();
    console.log("Respuesta de AWS:", data);

    } catch (error) {
      console.error('Fallo al establecer conexion con aws', error);
      alert("Error de conexion")
    }
    finally {
      setIsLoading(false)
    }
  }


  
  
  return(
  <form 
  className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl p-10" 
  onSubmit={handleSubmit} 
  noValidate
  >
      <div className="flex items-center gap-3 mb-8">
        <div className="text-blue-600">
           {/* Aquí iría un icono de Lucide o Heroicons */}
           <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
           </svg>
        </div>
        <h1 className="text-[2.5rem] font-black text-[#1e3a8a] tracking-tight">
          Message Router
        </h1>
      </div>

      <MessageInput text={text} setText={setText}/>
      <RepeatSelector selected={repeats} onSelect={setRepeats} />
      <ActionButton type="submit" isLoading={isLoading} /> 
    </form>
  );
};
