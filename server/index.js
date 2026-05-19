const express = require('express');
const cors = require('cors');
const videoRoutes = require('./routes/videoRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middlewares essenciais
app.use(cors()); // Permite que o frontend (Next.js) converse com este backend
app.use(express.json()); // Permite receber dados em formato JSON

// Rotas da API
app.use('/api/video', videoRoutes);

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`🚀 [VORTEX SERVER] Servidor rodando ativo na porta ${PORT}`);
    console.log(`📡 Rota de processamento disponível em: http://localhost:${PORT}/api/video/cortar-silencio`);
});