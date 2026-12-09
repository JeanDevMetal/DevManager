const pool = require("./config/database");

async function testarConexao() {
    try {
        const [resultado] = await pool.query("SELECT 1 AS conexao");

        console.log("Conexão com MySQL realizada com sucesso!");
        console.log(resultado);

    } catch (error) {
        console.error("Erro ao conectar com MySQL:", error.message);

    } finally {
        await pool.end();
    }
}

testarConexao();