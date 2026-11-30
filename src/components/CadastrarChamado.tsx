import axios from "axios"
import { backendUrl } from "../api/api"

export interface CadastrarChamadoProps{
    onSuccess: () => void;
}

export default function CadastrarChamado({
    onSuccess
}: CadastrarChamadoProps) {
    
    const criarChamado = async (form: FormData) => {
        try{
            await axios.post(`${backendUrl}/chamado/cadastrar`, {
                descricao: form.get("descricao")
            });

            onSuccess();
        }catch(error){
            alert("Houve um erro ao cadastrar o chamado");
        }
    }
    
    return (
        <div className="cadastrarChamadoContainer">
            <form method="POST" action={criarChamado}>
                <div className="formGroup">
                    <label>Descrição do Chamado</label>
                    <input required type="text" name="descricao" id="descricao" />
                </div>
                <button type="submit">Cadastrar Chamado</button>
            </form>
        </div>
    )
}