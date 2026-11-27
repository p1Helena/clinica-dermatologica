
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const origem = './images2';
const destino = './images-webp';

const caminhos = new Map();

function definirLargura(arquivo) {
    const caminho = arquivo.replace(/\\/g, '/');

    if (caminho.includes('/carousel/')) {
        return 1536;
    }

    if (caminho.includes('/exames/')) {
        return 800;
    }

    if (caminho.includes('/tratamentos/')) {
        return 800;
    }

    if (caminho.includes('/produtos/')) {
        return 600;
    }

    return 1000;
}

async function otimizarImagens(pastaOrigem, pastaDestino) {
    fs.mkdirSync(pastaDestino, { recursive: true });

    const arquivos = fs.readdirSync(pastaOrigem, {
        withFileTypes: true
    });

    for (const arquivo of arquivos) {
        const entrada = path.join(pastaOrigem, arquivo.name);
        const saida = path.join(pastaDestino, arquivo.name);

        if (arquivo.isDirectory()) {
            await otimizarImagens(entrada, saida);
            continue;
        }

        const extensao = path.extname(arquivo.name).toLowerCase();

        if (['.png', '.jpg', '.jpeg'].includes(extensao)) {
            const novoArquivo = saida.replace(/\.[^.]+$/, '.webp');

            if (fs.existsSync(novoArquivo)) {
                throw new Error(`Arquivo duplicado: ${novoArquivo}`);
            }

            await sharp(entrada)
                .rotate()
                .resize({
                    width: definirLargura(entrada),
                    fit: 'inside',
                    withoutEnlargement: true
                })
                .webp({
                    quality: 70,
                    effort: 6
                })
                .toFile(novoArquivo);

            const tamanhoOriginal = fs.statSync(entrada).size;
            const tamanhoNovo = fs.statSync(novoArquivo).size;

            const reducao = (
                (1 - tamanhoNovo / tamanhoOriginal) * 100
            ).toFixed(1);

            const caminhoAntigo = 'images/' +
                path.relative(origem, entrada).replace(/\\/g, '/');

            const caminhoNovo = 'images-webp/' +
                path.relative(destino, novoArquivo).replace(/\\/g, '/');

            caminhos.set(caminhoAntigo, caminhoNovo);

            console.log(
                `Imagem otimizada: ${entrada} | Redução: ${reducao}%`
            );

        } else {
            if (fs.existsSync(saida)) {
                throw new Error(`Arquivo duplicado: ${saida}`);
            }

            fs.copyFileSync(entrada, saida);

            const caminhoAntigo = 'images/' +
                path.relative(origem, entrada).replace(/\\/g, '/');

            const caminhoNovo = 'images-webp/' +
                path.relative(destino, saida).replace(/\\/g, '/');

            caminhos.set(caminhoAntigo, caminhoNovo);

            console.log(`Arquivo preservado: ${entrada}`);
        }
    }
}

function atualizarHTML() {
    const arquivoHTML = './index.html';

    let html = fs.readFileSync(arquivoHTML, 'utf8');

    fs.copyFileSync(arquivoHTML, './index-backup.html');

    for (const [antigo, novo] of caminhos) {
        html = html.split(antigo).join(novo);
    }

    fs.writeFileSync(arquivoHTML, html, 'utf8');

    console.log('HTML atualizado com sucesso!');
}

async function executar() {
    if (fs.existsSync(destino)) {
        throw new Error('A pasta images-webp já existe.');
    }

    await otimizarImagens(origem, destino);

    atualizarHTML();

    console.log('Otimização concluída!');
}

executar().catch(console.error);
