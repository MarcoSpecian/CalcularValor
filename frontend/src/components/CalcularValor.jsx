import { useState } from "react";

function CalcularValor() {
  const [qtd, setQtd] = useState("");
  const [tipoProduto, setTipoProduto] = useState("banana");
  const [valorProduto, setValorProduto] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setValorProduto(null);
    setError(null);

    try {
      const response = await fetch("http://localhost:3001/calcularvalor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ qtd: parseFloat(qtd), produto: tipoProduto }),
      });

      if (!response.ok) {
        const erroDados = await response.json();
        throw new Error(erroDados.error || "Erro ao calcular o valor!");
      }

      const data = await response.json();
      setValorProduto(data.valorTotal);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100 p-6">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-8 transform transition duration-300 hover:scale-[1.01]">
        <h1 className="text-3xl font-extrabold text-center text-purple-700 mb-8 tracking-tight">
          Calcular Produto
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Quantidade */}
          <div>
            <label
              htmlFor="quantidade"
              className="block text-gray-700 font-semibold mb-2"
            >
              Quantidade
            </label>
            <input
              type="number"
              id="quantidade"
              min="0"
              value={qtd}
              onChange={(e) => setQtd(e.target.value)}
              required
              placeholder="Digite a quantidade"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition"
            />
          </div>

          {/* Produto */}
          <div>
            <label
              htmlFor="produto"
              className="block text-gray-700 font-semibold mb-2"
            >
              Produto
            </label>
            <select
              id="produto"
              value={tipoProduto}
              onChange={(e) => setTipoProduto(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-purple-400 transition"
            >
              <option value="banana">🍌 Banana</option>
              <option value="ameixa">🍑 Ameixa</option>
              <option value="batata">🥔 Batata</option>
            </select>
          </div>

          {/* Botão */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg text-white font-semibold shadow-md transition ${
              loading
                ? "bg-purple-300 cursor-not-allowed"
                : "bg-purple-600 hover:bg-purple-700 active:bg-purple-800"
            }`}
          >
            {loading ? "Calculando..." : "Calcular"}
          </button>
        </form>

        {/* Mensagem de erro */}
        {error && (
          <div className="mt-6 p-4 rounded-lg bg-red-100 text-red-700 border border-red-300 text-center">
            ⚠️ {error}
          </div>
        )}

        {/* Resultado */}
        {valorProduto !== null && !isNaN(valorProduto) && (
          <div className="mt-8 p-4 rounded-lg bg-green-100 text-green-800 border border-green-300 text-center font-bold text-xl">
            ✅ Valor do Produto: R$ {Number(valorProduto).toFixed(2)}
          </div>
        )}
      </div>
    </div>
  );
}

export default CalcularValor;
