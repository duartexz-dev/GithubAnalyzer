# GithubAnalyzer

> Explore perfis públicos do GitHub em uma interface simples, responsiva e focada nas informações principais.

[**Acessar aplicação**](https://duartexz-dev.github.io/GithubAnalyzer/) · [**Ver repositório**](https://github.com/duartexz-dev/GithubAnalyzer)

## Sobre o projeto

O **GithubAnalyzer** é um projeto front-end que utiliza a API pública do GitHub para consultar informações de usuários. A proposta é reunir os dados principais de um perfil em uma experiência visual única, facilitando uma primeira análise da presença de uma pessoa na plataforma.

O projeto está em desenvolvimento. A consulta à API e a organização dos dados já estão implementadas; a integração completa dessas informações ao painel ainda está em andamento.

## Funcionalidades

### Implementado
- Página inicial de apresentação e navegação para a área de consulta.
- Campo para informar o nome de usuário do GitHub.
- Consulta de perfis públicos pela GitHub REST API.
- Tratamento de respostas inválidas e perfis não encontrados.
- Organização dos dados recebidos em um objeto próprio para facilitar o uso na interface.
- Interface em tema escuro, com layout responsivo e elementos visuais de carregamento.

### Em desenvolvimento
- Exibição dinâmica dos dados do perfil no painel.
- Listagem dos repositórios públicos.
- Leitura e apresentação do README do perfil.
- Integração dos links e demais informações complementares.

## Tecnologias

| Tecnologia | Utilização |
| --- | --- |
| HTML5 | Estrutura e conteúdo das páginas |
| CSS3 | Layout, responsividade, identidade visual e animações |
| JavaScript (Vanilla) | Lógica da aplicação, eventos e consumo da API |
| GitHub REST API | Consulta de dados públicos dos usuários |

O projeto não utiliza frameworks JavaScript nem exige instalação de dependências ou processo de build.

## Agentes de design para GitHub Copilot

O repositório inclui agentes personalizados em `.github/agents/`. Use **Designer Orchestrator** como ponto de entrada: ele entende o pedido, registra o escopo e coordena o especialista visual, QA e auditoria de segurança em etapas separadas.

| Agente | Responsabilidade |
| --- | --- |
| Designer Orchestrator | Descoberta, Design Brief e coordenação dos especialistas. |
| Minimalism Designer | Hierarquia clara, simplicidade e redução de ruído visual. |
| Maximalism Designer | Composições expressivas sem perder legibilidade. |
| Glassmorphism Designer | Camadas translúcidas e desfoque com contraste adequado. |
| Neumorphism Designer | Superfícies táteis e profundidade suave com limites perceptíveis. |
| Neobrutalism Designer | Geometria, bordas e contraste expressivos. |
| Editorial Designer | Tipografia, grid e hierarquia para conteúdo denso. |
| Motion Designer | Microinterações, feedback e transições da interface. |
| Motion Graphics Designer | Movimento gráfico, tipografia animada e transições de cena. |
| Design QA/Repair | Verificação e correção de bugs confirmados após a implementação. |
| Design Security Auditor | Auditoria independente e somente leitura de segurança e privacidade. |

No VS Code, abra o Copilot Chat e selecione o agente desejado no seletor de agentes. Para um trabalho completo de redesign, comece pelo **Designer Orchestrator**. Os agentes de QA e segurança atuam depois da implementação, sem editar em paralelo os mesmos arquivos.

## Como executar localmente

1. Clone o repositório:

   ```bash
   git clone https://github.com/duartexz-dev/GithubAnalyzer.git
   ```

2. Entre na pasta:

   ```bash
   cd GithubAnalyzer
   ```

3. Abra o arquivo `index.html` no navegador ou execute o projeto com uma extensão de servidor local, como o Live Server do VS Code.

Também é possível testar a versão publicada pelo [GitHub Pages](https://duartexz-dev.github.io/GithubAnalyzer/).

## Como funciona a consulta

A aplicação recebe um nome de usuário e faz uma requisição ao endpoint público:

```http
GET https://api.github.com/users/{username}
```

A resposta é convertida em um objeto de aplicação com os seguintes campos:

- **Identificação:** nome de usuário e nome público.
- **Perfil:** biografia, avatar, localização e blog.
- **Atividade pública:** quantidade de repositórios, seguidores e contas seguidas.
- **Datas:** criação e última atualização do perfil.

A consulta é feita diretamente pelo navegador. Não é necessário informar token ou realizar login para consultar perfis públicos. As requisições estão sujeitas aos limites de uso da API do GitHub.

## Estrutura do projeto

```text
GithubAnalyzer/
├── .github/
│   └── agents/      # Agentes personalizados de design e QA
├── index.html       # Página inicial
├── home.html        # Área de consulta e painel do perfil
├── home.js          # Consulta à API e organização dos dados
├── styles.css       # Estilos principais e responsividade
├── animations.js    # Rotinas auxiliares de animação
└── README.md        # Documentação do projeto
```

## Objetivo de desenvolvimento

Este projeto faz parte da minha prática com desenvolvimento front-end. O foco é evoluir a aplicação por etapas, trabalhando principalmente com:

- Manipulação do DOM e eventos em JavaScript.
- Funções assíncronas, `async/await` e `fetch`.
- Consumo e tratamento de APIs REST.
- Organização de dados em objetos.
- Construção de interfaces responsivas.

---

Desenvolvido por [duartexz-dev](https://github.com/duartexz-dev).
