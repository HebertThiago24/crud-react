import { useState } from "react";
import { Link } from "react-router-dom";

function Crud() {
  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState("");
  const [idEditando, setIdEditando] = useState(null);

  const salvar = () => {
    if (nome.trim() === "") return;

    if (idEditando !== null) {
      const listaAtualizada = produtos.map((p) =>
        p.id === idEditando ? { ...p, nome } : p,
      );
      setProdutos(listaAtualizada);
      setIdEditando(null);
    } else {
      const novoProduto = {
        id: Date.now(),
        nome,
      };
      setProdutos([...produtos, novoProduto]);
    }

    setNome("");
  };

  const prepararEdicao = (produto) => {
    setNome(produto.nome);
    setIdEditando(produto.id);
  };

  const excluir = (id) => {
    const listaFiltrada = produtos.filter((p) => p.id !== id);
    setProdutos(listaFiltrada);
  };

  return (
    <div className="crud-page">
      <div className="p-10">
        <header className="flex justify-between items-center mb-10 max-w-4xl mx-auto">
          <h1 className="text-3xl font-black text-blue-900">
            Gerenciar Estoque
          </h1>

          <Link to="/" className="text-blue-700 font-bold hover:underline">
            ← Voltar
          </Link>
        </header>

        <div className="crud-card-input">
          <input
            type="text"
            className="crud-input"
            placeholder={idEditando ? "Alterando..." : "Digite o produto"}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <button onClick={salvar} className="crud-btn-add">
            {idEditando ? "Salvar" : "Adicionar"}
          </button>
        </div>

        <div className="crud-table-container">
          <table className="crud-table">
            <thead>
              <tr>
                <th>Produto</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {produtos.length === 0 ? (
                <tr>
                  <td colSpan="2" className="text-center p-10 text-gray-400">
                    Nenhum produto cadastrado
                  </td>
                </tr>
              ) : (
                produtos.map((p) => (
                  <tr key={p.id}>
                    <td>{p.nome}</td>

                    <td>
                      <button
                        onClick={() => prepararEdicao(p)}
                        className="crud-btn-edit"
                      >
                        Editar
                      </button>

                      <button
                        onClick={() => excluir(p.id)}
                        className="crud-btn-delete"
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Crud;
