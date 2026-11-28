
# Lumiè | Dermatology Clinic

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![jQuery](https://img.shields.io/badge/jQuery-0769AD?style=for-the-badge&logo=jquery&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

[English](#english) | [Português](#português)


## Live Demo | Demonstração

🔗 [Access the website | Acesse o site](https://lumie-dermatologia.vercel.app/)


---

## Project Preview | Prévia do Projeto

### Desktop

<p align="center">
  <img src="./screenshots/desktop.png" alt="Lumiè - Desktop version" width="100%">
</p>

### Mobile

<p align="center">
  <img src="./screenshots/mobile.png" alt="Lumiè - Mobile version" width="300">
</p>

---

## English

### About the Project

Lumiè is a responsive institutional website developed for a fictional dermatology clinic, combining an elegant visual identity, intuitive navigation, accessibility, and front-end performance optimization.

The project presents dermatological consultations, aesthetic treatments, a skincare product catalog, and a contact section through a modern and user-friendly interface.

Developed as part of my Front-End Engineering studies at EBAC, this project demonstrates the practical application of responsive web development, UI design, JavaScript interactions, accessibility, and automated image optimization.

### Features

- Responsive layout for desktop, tablet, and mobile devices.
- Interactive image carousel.
- Responsive navigation menu.
- Smooth scrolling and active navigation tracking.
- Dermatological consultation and treatment sections.
- Skincare product catalog organized into interactive tabs.
- Contact form with client-side validation.
- Automatic phone number formatting.
- Google Maps loaded on user interaction.
- Semantic HTML and accessibility improvements.
- Optimized WebP images.
- Lazy loading for non-critical images.
- SEO improvements.
- Automated image optimization using Node.js and Sharp.
- Deployment on Vercel.

### Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure and accessibility |
| CSS3 | Styling, responsiveness, and visual identity |
| JavaScript | Interactive functionality |
| Bootstrap 5 | Responsive layout and UI components |
| Bootstrap Icons | Interface iconography |
| jQuery | DOM manipulation and event handling |
| jQuery Mask Plugin | Phone number formatting |
| jQuery Validation | Client-side form validation |
| Node.js | Image processing automation |
| Sharp | Image compression and WebP conversion |
| Google Fonts | Typography |
| Git & GitHub | Version control |
| Vercel | Deployment and hosting |

### Project Structure

```text
clinica-de-dermatologia/
│
├── images-webp/
│   ├── carousel/
│   ├── exames/
│   ├── tratamentos/
│   └── produtos/
│       ├── limpeza/
│       ├── creme-facial/
│       ├── manchas/
│       ├── couro-cabeludo/
│       └── anti-idade/
│
├── index.html
├── main.css
├── main.js
├── otimizar-imagens.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

### Performance and Optimization

The project underwent several optimization stages to improve loading speed, accessibility, and user experience while preserving the original visual identity.

#### Image Optimization

An automated image processing script was developed using Node.js and Sharp to compress images and convert supported formats to WebP.

| Optimization Stage | Total Image Size |
|---|---:|
| Original images | 32.62 MB |
| First compression | 9.63 MB |
| Second compression | 5.07 MB |
| Final WebP optimization | 1.02 MB |

**Total image size reduction: approximately 96.87%.**

Additional optimizations included:

- Lazy loading for non-critical images.
- Prioritized loading of the first carousel image.
- Deferred JavaScript execution.
- Removal of duplicate library imports.
- Preconnection to external font resources.
- On-demand Google Maps loading.
- Improved semantic HTML.
- Accessible form labels and navigation controls.
- Improved color contrast.
- Metadata optimization.

### Lighthouse Results

The following results were obtained using Google Lighthouse on the production domain on November 27, 2026.

| Category | Desktop | Mobile (best run) |
|---|---:|---:|
| Performance | 99 | 90 |
| Accessibility | 100 | 100 |
| Best Practices | 77 | 77 |
| SEO | 100 | 100 |

Best Practices also reached 100 in incognito tests on the deployment URL.

Mobile performance scores varied between 70 and 90 across three tests on the production domain.

#### Performance Metrics

| Metric | Desktop | Mobile (best run) |
|---|---:|---:|
| First Contentful Paint (FCP) | 0.6 s | 1.9 s |
| Largest Contentful Paint (LCP) | 0.8 s | 3.2 s |
| Total Blocking Time (TBT) | 0 ms | 150 ms |
| Cumulative Layout Shift (CLS) | 0.001 | 0 |
| Speed Index | 0.6 s | 1.9 s |

Lighthouse results may vary depending on network conditions, browser configuration, device performance, and third-party resources.

### Running the Project Locally

Clone the repository:

```bash
git clone https://github.com/p1Helena/clinica-dermatologica.git
```

Navigate to the project directory:

```bash
cd clinica-dermatologica
```

Open the project in Visual Studio Code:

```bash
code .
```

Open `index.html` in your browser or use the Live Server extension.

No build process is required to run the website.

### Image Optimization Script

The repository includes an image optimization script developed with Node.js and Sharp.

To install the development dependencies:

```bash
npm install
```

To run the image optimization script:

```bash
node otimizar-imagens.js
```

**Note:** The original image directory is not included in the repository. The script requires the original source images to be restored before execution.

The optimized images are already available in the `images-webp` directory, so running the script is not necessary to use the website.

### Future Improvements

- Further optimization of mobile loading performance.
- Responsive images using `srcset` and `sizes`.
- Integration with a backend contact service.
- Online appointment scheduling.
- Integration with a product management system.
- Automated accessibility and functionality testing.

### Developer

**Patrícia Helena Costa Cruz**

Front-End Developer | UX/UI Designer | Architect

GitHub: https://github.com/p1Helena

### Disclaimer

This is a fictional and educational project developed for learning and portfolio purposes.

Lumiè is not an operational dermatology clinic. The website does not provide medical services, diagnoses, real appointment scheduling, or commercial transactions.

The contact form and location map are demonstrative. Product names and third-party trademarks belong to their respective owners.

---

## Português

### Sobre o Projeto

A Lumiè é um website institucional responsivo desenvolvido para uma clínica de dermatologia fictícia, combinando uma identidade visual elegante, navegação intuitiva, acessibilidade e otimização de desempenho front-end.

O projeto apresenta consultas dermatológicas, tratamentos estéticos, um catálogo de produtos de skincare e uma seção de contato por meio de uma interface moderna e intuitiva.

Desenvolvido como parte dos meus estudos de Engenharia Front-End na EBAC, o projeto demonstra a aplicação prática de desenvolvimento web responsivo, design de interfaces, interações com JavaScript, acessibilidade e automação da otimização de imagens.

### Funcionalidades

- Layout responsivo para desktops, tablets e dispositivos móveis.
- Carrossel interativo de imagens.
- Menu de navegação responsivo.
- Rolagem suave e identificação da seção ativa.
- Seções de consultas e tratamentos dermatológicos.
- Catálogo de produtos de skincare organizado em abas interativas.
- Formulário de contato com validação no front-end.
- Máscara automática para número de telefone.
- Carregamento do Google Maps mediante interação do usuário.
- HTML semântico e melhorias de acessibilidade.
- Imagens otimizadas no formato WebP.
- Carregamento sob demanda de imagens não prioritárias.
- Melhorias de SEO.
- Automação da otimização de imagens com Node.js e Sharp.
- Publicação na Vercel.

### Tecnologias Utilizadas

| Tecnologia | Finalidade |
|---|---|
| HTML5 | Estrutura semântica e acessibilidade |
| CSS3 | Estilização, responsividade e identidade visual |
| JavaScript | Funcionalidades interativas |
| Bootstrap 5 | Layout responsivo e componentes de interface |
| Bootstrap Icons | Iconografia da interface |
| jQuery | Manipulação do DOM e gerenciamento de eventos |
| jQuery Mask Plugin | Máscara de telefone |
| jQuery Validation | Validação de formulário no front-end |
| Node.js | Automação do processamento de imagens |
| Sharp | Compressão e conversão de imagens para WebP |
| Google Fonts | Tipografia |
| Git e GitHub | Controle de versionamento |
| Vercel | Publicação e hospedagem |

### Estrutura do Projeto

```text
clinica-de-dermatologia/
│
├── images-webp/
│   ├── carousel/
│   ├── exames/
│   ├── tratamentos/
│   └── produtos/
│       ├── limpeza/
│       ├── creme-facial/
│       ├── manchas/
│       ├── couro-cabeludo/
│       └── anti-idade/
│
├── index.html
├── main.css
├── main.js
├── otimizar-imagens.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

### Desempenho e Otimização

O projeto passou por diferentes etapas de otimização para melhorar a velocidade de carregamento, a acessibilidade e a experiência do usuário, preservando sua identidade visual.

#### Otimização de Imagens

Foi desenvolvido um script automatizado utilizando Node.js e Sharp para realizar a compressão das imagens e a conversão dos formatos compatíveis para WebP.

| Etapa de Otimização | Tamanho Total das Imagens |
|---|---:|
| Imagens originais | 32,62 MB |
| Primeira compressão | 9,63 MB |
| Segunda compressão | 5,07 MB |
| Otimização final em WebP | 1,02 MB |

**Redução total do tamanho das imagens: aproximadamente 96,87%.**

Outras otimizações realizadas:

- Lazy loading para imagens não prioritárias.
- Priorização do carregamento da primeira imagem do carrossel.
- Carregamento adiado dos scripts JavaScript.
- Remoção de importações duplicadas de bibliotecas.
- Pré-conexão com recursos externos de tipografia.
- Carregamento do Google Maps sob demanda.
- Melhorias na estrutura semântica do HTML.
- Labels acessíveis e melhorias nos controles de navegação.
- Melhoria do contraste de cores.
- Otimização de metadados.

### Resultados do Lighthouse

Os resultados abaixo foram obtidos utilizando o Google Lighthouse no domínio de produção em 27 de novembro de 2026.

| Categoria | Desktop | Mobile (melhor teste) |
|---|---:|---:|
| Desempenho | 99 | 90 |
| Acessibilidade | 100 | 100 |
| Boas práticas | 77 | 77 |
| SEO | 100 | 100 |

A categoria de boas práticas também atingiu 100 pontos em testes realizados em janela anônima na URL específica do deployment.

O desempenho mobile variou entre 70 e 90 pontos em três testes realizados no domínio de produção.

#### Métricas de Desempenho

| Métrica | Desktop | Mobile (melhor teste) |
|---|---:|---:|
| First Contentful Paint (FCP) | 0,6 s | 1,9 s |
| Largest Contentful Paint (LCP) | 0,8 s | 3,2 s |
| Total Blocking Time (TBT) | 0 ms | 150 ms |
| Cumulative Layout Shift (CLS) | 0,001 | 0 |
| Speed Index | 0,6 s | 1,9 s |

Os resultados do Lighthouse podem variar conforme as condições de conexão, configurações do navegador, desempenho do dispositivo e recursos de terceiros.

### Executando o Projeto Localmente

Clone o repositório:

```bash
git clone https://github.com/p1Helena/clinica-dermatologica.git

```

Acesse a pasta do projeto:

```bash
cd clinica-dermatologica
```

Abra o projeto no Visual Studio Code:

```bash
code .
```

Abra o arquivo `index.html` no navegador ou utilize a extensão Live Server.

Não é necessário realizar um processo de build para executar o website.

### Script de Otimização de Imagens

O repositório inclui um script de otimização de imagens desenvolvido utilizando Node.js e Sharp.

Para instalar as dependências de desenvolvimento:

```bash
npm install
```

Para executar o script de otimização:

```bash
node otimizar-imagens.js
```

**Observação:** A pasta de imagens originais não está incluída no repositório. Para executar novamente o script, é necessário restaurar previamente as imagens de origem.

As imagens otimizadas já estão disponíveis na pasta `images-webp`, portanto não é necessário executar o script para utilizar o website.

### Melhorias Futuras

- Otimização adicional do desempenho mobile.
- Implementação de imagens responsivas com `srcset` e `sizes`.
- Integração do formulário de contato com um back-end.
- Implementação de agendamento online.
- Integração com um sistema de gerenciamento de produtos.
- Implementação de testes automatizados de acessibilidade e funcionalidades.

### Desenvolvedora

**Patrícia Helena Costa Cruz**

Desenvolvedora Front-End | UX/UI Designer | Arquiteta

GitHub: https://github.com/p1Helena

### Aviso Legal

Este é um projeto fictício e educacional, desenvolvido para fins de aprendizado e composição de portfólio profissional.

A Lumiè não é uma clínica de dermatologia em funcionamento. O website não oferece serviços médicos, diagnósticos, agendamentos reais ou transações comerciais.

O formulário de contato e o mapa de localização possuem finalidade demonstrativa. Os nomes dos produtos e as marcas de terceiros pertencem aos seus respectivos proprietários.
