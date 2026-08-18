import express from 'express'; // Importa o framework
const app = express(); // Inicializa a aplicação

// Habilita o servidor a entender dados em formato JSON
app.use(express.json());

// Define uma rota do tipo GET no endereço /home
app.get('/home', (request, response) => {
    return response.send("Bem-vindo à nossa API!");
});

// Faz o servidor "escutar" requisições na porta 3333
app.listen(3333, () => console.log("Servidor rodando na porta 3333"));