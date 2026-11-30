import axios from "axios";
import { useEffect, useState } from "react";
import { backendUrl } from "../api/api";
import Chamado from "../models/chamado";
import CadastrarChamado from "./CadastrarChamado";

export type filtroStatus = "TODOS" | "NAORESOLVIDOS" | "RESOLVIDOS";

export default function ListarChamados() {

    const [loading, setLoading] = useState<boolean>(true);
    const [chamados, setChamados] = useState<Chamado[]>([]);
    const [filtroStatus, setFiltroStatus] = useState<filtroStatus>("TODOS");

    const buscarChamados = async () => {
        try {

            let url = `${backendUrl}/chamado/listar`

            switch (filtroStatus) {
                case "TODOS": url = `${backendUrl}/chamado/listar`; break;
                case "NAORESOLVIDOS": url = `${backendUrl}/chamado/naoresolvidos`; break;
                case "RESOLVIDOS": url = `${backendUrl}/chamado/resolvidos`; break;
            }

            const response = await axios.get(url);

            const chamados = response.data;
            if (response.data) {
                setChamados(chamados)
            }
        } catch (error) {
            alert("Houve um erro ao buscar os chamados");
        } finally {
            setLoading(false);
        }
    }

    const atualizarStatus = async (id: number) => {
        try{
            const response = await axios.patch(`${backendUrl}/chamado/alterar/${id}`)

            alert(response.data);
            buscarChamados();
        }catch(error){
            alert("Houve um erro ao atualizar o status do chamado");
        }
    }

    useEffect(() => {
        buscarChamados();
    }, [filtroStatus]);

    if (loading) {
        return (
            <div>
                <h1>Carregando...</h1>
            </div>
        )
    }
    return (
        <div className="App">
            <CadastrarChamado onSuccess={buscarChamados}/>
            <div className="containerFiltro">
                <button onClick={() => { setFiltroStatus("TODOS") }} className={`botaoFiltro ${filtroStatus == "TODOS" && "botaoFiltroAtivado"}`}>Todos</button>
                <button onClick={() => { setFiltroStatus("NAORESOLVIDOS") }} className={`botaoFiltro ${filtroStatus == "NAORESOLVIDOS" && "botaoFiltroAtivado"}`}>Não Concluídos</button>
                <button
                    onClick={() => { setFiltroStatus("RESOLVIDOS") }}
                    className={`botaoFiltro ${filtroStatus == "RESOLVIDOS" && "botaoFiltroAtivado"}`}
                >
                    Concluídos
                </button>
            </div>
            {chamados.length > 0 ? (
                <table className="chamados">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>DESCRIÇÃO</th>
                        <th>DATA</th>
                        <th>STATUS</th>
                        <th>AÇÕES</th>
                    </tr>
                </thead>
                <tbody>
                    {chamados.map(c => {
                        let classe = "chamadoAberto";
                        if (c.status == "Em atendimento") {
                            classe = "chamadoAtendimento"
                        }
                        if (c.status == "Resolvido") {
                            classe = "chamadoResolvido";
                        }
                        return (
                            (
                                <tr key={c.id}>
                                    <td>{c.id}</td>
                                    <td>{c.descricao}</td>
                                    <td>{new Date(c.criadoEm).toLocaleDateString("pt-br")}</td>
                                    <td>
                                        <div className={`${classe} status`}>{c.status}</div>
                                    </td>
                                    <td>
                                        <button onClick={() => atualizarStatus(c.id)}>Atualizar</button>
                                    </td>
                                </tr>
                            )
                        )
                    })}
                </tbody>
            </table>
            ) : (
                <h1>Nenhum chamado encontrado!</h1>
            )}

        </div>
    );
}
