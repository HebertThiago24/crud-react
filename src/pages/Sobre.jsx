import { Link } from "react-router-dom";

function Sobre() {
  return (
    <div className="home-container p-10">
      <div className="sobre-card text-center">
        <h1 className="home-title">Sobre o Projeto</h1>

        <p className="text-white text-lg max-w-lg mx-auto mb-6">
          Este projeto foi desenvolvido para praticar React Router,
          gerenciamento de estados com Hooks, estilização com Tailwind CSS e
          lógica de CRUD no React.
        </p>

        <div className="mt-6 text-center">
          <h3 className="font-bold text-white mb-3 text-xl">
            Funcionalidades:
          </h3>

          <ul className="list-disc text-left inline-block space-y-2 text-white">
            <li>CRUD completo: adicionar, editar e excluir produtos</li>
            <li>Navegação entre páginas sem recarregar</li>
          </ul>
        </div>

        <Link to="/">
          <button className="mt-8 bg-blue-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-800 transition">
            Voltar para Início
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Sobre;
