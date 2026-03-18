import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-container">
      <div className="home-content-card text-center">
        <h1 className="home-title">Bem-vindo à lista de produtos</h1>

        <p className="text-white text-lg mb-6">
          Explore as funcionalidades do projeto usando os botões abaixo.
        </p>

        <div className="flex flex-col items-center gap-4">
          <Link to="/crud">
            <button className="bg-blue-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-800 transition">
              Ir para o CRUD
            </button>
          </Link>

          <Link
            to="/sobre"
            className="text-white underline hover:text-blue-200"
          >
            Sobre o projeto
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
