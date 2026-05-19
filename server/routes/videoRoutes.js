const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { processarCortesDeSilencio } = require('../utils/videoProcessor');

// Garante que a pasta uploads existe
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

// Configuração do Multer para lidar com o upload do vídeo
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, 'bruto_' + Date.now() + path.extname(file.originalname));
    }
});
const upload = multer({ storage });

// Rota POST que recebe o vídeo e aciona o FFmpeg
router.post('/cortar-silencio', upload.single('video'), async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ erro: 'Nenhum vídeo foi enviado para processamento.' });
    }

    const inputPath = req.file.path;
    const outputPath = path.join(uploadDir, 'vortex_editado_' + Date.now() + '.mp4');

    try {
        console.log(`[API] Vídeo recebido. Iniciando motor VORTEX...`);
        // Aciona o módulo que criamos anteriormente
        const resultPath = await processarCortesDeSilencio(inputPath, outputPath);
        
        // Retorna sucesso para o Frontend
        res.status(200).json({ 
            sucesso: true, 
            mensagem: 'Vídeo processado com sucesso!', 
            arquivoFinal: resultPath 
        });
    } catch (erro) {
        console.error('[API] Falha no processamento:', erro);
        res.status(500).json({ erro: 'Erro interno ao processar o vídeo.' });
    }
});

module.exports = router;