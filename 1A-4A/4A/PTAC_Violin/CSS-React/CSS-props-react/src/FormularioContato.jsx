import { useState } from "react"

export default function FormularioContato() {
    const [nome, setNome] = useState("")

    function aoEnviar(){

    }
    return(
        <form onSubmit={aoEnviar}>
            <label>Nome Completo</label>
            <input 
                type="text" 
                value={nome}
                onChange={evento => setNome(evento.target.value)}
            />
            <button type="submit">Enviar</button>
        </form>
    )
}