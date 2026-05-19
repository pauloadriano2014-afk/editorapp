const ffmpeg = require('fluent-ffmpeg');
const ffmpegInstaller = require('@ffmpeg-installer/ffmpeg');

// Diz para o Node onde está o "motor" do FFmpeg que acabamos de instalar
ffmpeg.setFfmpegPath(ffmpegInstaller.path);

/**
 * Função responsável por aplicar filtros no vídeo.
 * Nesta primeira versão, aplicamos o filtro de remoção de silêncio no áudio.
 */
async function processarCortesDeSilencio(inputPath, outputPath) {
    return new Promise((resolve, reject) => {
        console.log(`[VORTEX ENGINE] Iniciando processamento do arquivo: ${inputPath}...`);
        console.log(`[VORTEX ENGINE] Aplicando algoritmos de remoção de silêncio...`);

        ffmpeg(inputPath)
            // Este filtro de áudio corta silêncios maiores que 0.5 segundos (abaixo de -30 decibéis)
            // Em versões futuras, faremos a separação de trilha para manter o vídeo 100% sincronizado nos Jump Cuts.
            .outputOptions([
                '-af silenceremove=stop_periods=-1:stop_duration=0.5:stop_threshold=-30dB'
            ])
            .on('end', () => {
                console.log(`[VORTEX ENGINE] ✅ Sucesso! Novo vídeo gerado em: ${outputPath}`);
                resolve(outputPath);
            })
            .on('error', (err) => {
                console.error(`[VORTEX ENGINE] ❌ Erro ao processar:`, err);
                reject(err);
            })
            .save(outputPath);
    });
}

module.exports = {
    processarCortesDeSilencio
};