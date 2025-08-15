import React, {useState, useEffect} from "react";
import {enderecoServidor} from '../../utils';


export default function TelaLed() {
    const [statusLed, setStatusLed ] = useState('Desconhecido');

    const buscarStatus = async() =>{
        try{
            const resposta = await fetch(`${enderecoServidor}/api/status`);
            const dados = await resposta.json();
            setStatusLed(dados.status);
        }catch(error){
            console.log('Erro ao buscar status', error)
        }
    }

    const enviarComando = async(comando) => {
        try{
            const resposta = await fetch(`${enderecoServidor}/api/comando`, {
                method: 'POST',
                headers: {
                    'Content-type': 'application/json',
                },
                body: JSON.stringify({comando}),

            });
            const dados = await resposta.json();
            console.log(dados.message);
            buscarStatus();
        }catch(error){
            console.log('Erro ao enviar comando', error)
        }
    }

    useEffect(() => {
        buscarStatus();
        const intervalo = setInterval(buscarStatus, 1000);
        return () => clearInterval(intervalo);
    }, [])

    return(
        <div className="flex flex-col  bg-gray-100 p-6">
            <h1 className="text-4xl font-bold text-green-800 mb-4">
                Controle do Led</h1>

                {/* led que acende */}
                <div>
                    <div className="flex items-center gap-2 my-2 rounded-none">
                        <img
                            src={statusLed === 'LIGADO' ? '/assets/images/1.png' : '/assets/images/2.png'}
                            alt={`LED ${statusLed}`}
                            className="w-20 h-20"
                        />
                        <div
                         className={`w-4 h-4 rounded-full  ${statusLed === 'LIGADO' ? 'bg-red-500' :
                            statusLed === 'DESLIGADO' ? 'bg-gray-300' : 'bg-gray-800'}`}
                    ></div>
                        <p>Status Atual: <span className="font-bold">{statusLed}</span></p>
                    </div>
                </div>

                <div className="flex flex-wrap p-2 gap-3 ">
                    <button  onClick={() => enviarComando('LIGADO')} className="px-5 py-1 hover:brightness-50 text-white rounded bg-green-500">Ligar</button>
                    <button onClick={() => enviarComando('DESLIGADO')} className="px-3 py-1 hover:brightness-50 text-white rounded bg-red-500">Desligar</button>
                </div>
        </div>
    )
}