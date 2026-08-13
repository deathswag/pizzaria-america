import api from "../../services/api"
import React, { useState, useEffect } from "react"
import MenuFuncionario from "../MenuFuncionario/MenuFuncionario"


const ListarProduto = () => {


  // useState: é um hook do React que serve para armazenar e controlar o estado de um componente (variáveis)
  // ele permite que o componente possa decidir variáveis e lembrar valores entre renderizações do componente

  // Composição const [nome da variável, função para alterar o valor da variável] = valor inicial da variável
  // const [numero, setNumero] = useState(0)
  // para nosso aplicativo, preciso de uma array de produtos iniciando com um array vazio
  // Por que ??? o objetivo é que essa array seja preenchida com os produtos que vêm da API - BACK-END
  // no momento em que a página for "carregada"


  const [produtos, setProdutos] = useState([])

// useEffect: é um hook do React para executar códigos que ficam fora do controle direto da renderização
// visual, os chamados "efeitos colaterais"
// Exemplo: buscar dados de uma API, configurar cronômetros, fazer algo quando o usuário aperta uma tecla,
// aplicar o modo escuro na página

// Em nossa página, vamos utilizar para acessar a API-BACK END e carregar nossa tabela de produtos toda vez
// que a página for carregada.

// useEffect (função que será executada, quando esse valor for alterado a função é chamada novamente)

// Obs: [] manter vazio, quando você quiser que o seu código rode exatamente uma única vez, logo após o componente
// carregar na tela.
// Resumindo []: Execute isso quando a página carregar e depois "ignore", não importa o que mude na tela.

useEffect(() => {
    api
      .get("/produtos")
      .then((response) => {
        // deu certo
        console.log("Produtos carregados com sucesso:", response.data)
        setProdutos(response.data)
      })
      .catch((error) => {
        // deu errado
        console.error("Erro ao buscar produtos:", error)
      })
}, [])


/* const arrayProdutos = [
    {
      id: 1,
      nome: "Pizza de Calabresa",
      precoVenda: 59.90,
      descricao: "Pizza de calabresa com banstante cebola"
    },
    {
      id: 2,
      nome: "Pizza de Mussarela",
      precoVenda: 69.90,
      descricao: "Pizza de mussarela com tomates frescos"
    },
    {
      id: 3,
      nome: "Pizza de Frango",
      precoVenda: 63.80,
      descricao: "Pizza de frango com catupiry"
    }
  ]

*/


  return (

    <div className="container">
      <MenuFuncionario />

      <div className="table-responsive">
        <table className="table table-bordered table-striped table-hover">
          <thead className="table-success">
            <tr>
              <th>Nome</th>
              <th>Preço</th>
              <th>Descrição</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>

            {produtos.map((produto) => (
              <tr key={produto.id}>
                <td style={{ fontSize: "13px" }}>{produto.nome}</td>
                <td style={{ fontSize: "13px" }}>
                  {
                    new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL"
                    }).format(produto.precoVenda)
                  }
                </td>
                <td style={{ fontSize: "13px" }}>{produto.descricao}</td>
                <td className="text-center fs-6" style={{ width: "100px" }}>
                  {/* Botão de Editar */}
                  <button
                    className="btn btn-sm btn-primary me-2">
                    <i className="fas fa-pencil-alt"></i>{" "}
                    {/* Ícone de editar */}
                  </button>

                  {/* Botão de Excluir */}
                  <button
                    className="btn btn-sm btn-danger">
                    <i className="fas fa-trash-alt"></i>{" "}
                    {/* Ícone de excluir */}
                  </button>
                </td>
              </tr>
            ))}




          </tbody>
        </table>
      </div>




    </div>
  )
}

export default ListarProduto

