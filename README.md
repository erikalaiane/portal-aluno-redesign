# 🏛️ Portal do Aluno — Redesign Conceitual

Redesign de interface para um portal acadêmico, desenvolvido como projeto de estudo e portfólio, com foco em experiência do usuário, organização das informações e modernização visual.

<div align="center">

![React](https://img.shields.io/badge/REACT-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JAVASCRIPT-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/TAILWIND_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/VITE-646CFF?style=for-the-badge&logo=vite&logoColor=white)

**Uma nova experiência para a vida acadêmica.**

[![VER O PROJETO](https://img.shields.io/badge/VER_O_PROJETO-273751?style=for-the-badge&logo=vercel&logoColor=white)](LINK_DA_DEMO)

<br />

<img src="./public/preview.png" alt="Prévia do redesign do Portal do Aluno" width="100%" />

<br />

> Projeto independente e conceitual, desenvolvido para fins educacionais e de portfólio. Não possui vínculo oficial com a instituição de ensino.

</div>

---

## 📌 Sobre o Projeto

O **Portal do Aluno — Redesign Conceitual** propõe uma nova abordagem visual e estrutural para a experiência de navegação em um ambiente acadêmico.

O projeto busca tornar o acesso às informações acadêmicas mais intuitivo, organizado e agradável, reunindo diferentes serviços em uma interface consistente.

O desenvolvimento foi pensado a partir de três pilares:

- **Usabilidade:** facilitar o acesso às informações e funcionalidades do portal.
- **Organização:** estruturar conteúdos acadêmicos em páginas e componentes bem definidos.
- **Design:** criar uma interface moderna, visualmente consistente e responsiva.

---

## 📄 Páginas

O projeto reúne diferentes áreas da experiência acadêmica:

- **Início:** painel principal com informações e resumos da vida acadêmica.
- **Boletim:** visualização de notas e resultados das disciplinas.
- **Financeiro:** informações sobre pagamentos e situação financeira.
- **Frequência:** acompanhamento da frequência nas disciplinas.
- **Carteirinha:** apresentação da identificação acadêmica.
- **Grade:** visualização da grade curricular.
- **Histórico:** consulta ao histórico acadêmico.
- **Horas PAC:** acompanhamento das horas de atividades complementares.
- **Negociação:** área relacionada a negociações financeiras.
- **Segunda Chamada:** informações sobre solicitações de segunda chamada.
- **Situação Curricular:** acompanhamento da situação do currículo.
- **Turma:** informações relacionadas às turmas.

---

## 🎨 Decisões de Design e Desenvolvimento

- Interface organizada para facilitar a localização das informações acadêmicas.
- Componentização para evitar repetição de código e manter a consistência visual.
- Separação dos dados em arquivos próprios, facilitando a manutenção e atualização das informações.
- Organização das páginas por funcionalidade.
- Utilização de componentes reutilizáveis para elementos recorrentes da interface.
- Estruturação de estilos e funções auxiliares em diretórios específicos.
- Personalização do tema com Tailwind CSS 4, utilizando tokens de cores e tipografia definidos diretamente no CSS.

---

## 🧩 Componentes

A interface utiliza componentes reutilizáveis para organizar diferentes elementos do portal.

| Componente | Responsabilidade |
|---|---|
| `Header.jsx` | Cabeçalho da interface |
| `Sidebar.jsx` | Navegação lateral |
| `Layout.jsx` | Estrutura compartilhada das páginas |
| `Info.jsx` | Exibição de informações |
| `Stat.jsx` | Apresentação de indicadores |
| `StatusPill.jsx` | Indicadores visuais de status |
| `ParcelaCard.jsx` | Card de parcela financeira |
| `Voltar.jsx` | Elemento de navegação para retorno |

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Utilização |
|---|---|---|
| React | 19.3.1 | Construção da interface por componentes |
| JavaScript | ES Modules | Lógica e interatividade |
| Tailwind CSS | 4.3.5 | Estilização e design system |
| Vite | 8.4.0 | Ambiente de desenvolvimento e build |
| React Router DOM | 7.18.7 | Gerenciamento de rotas e navegação |
| Lucide React | 1.87.0 | Biblioteca de ícones |
| ESLint | 10.15.0 | Análise estática e qualidade do código |

### Configuração de Estilos

O projeto utiliza Tailwind CSS 4 integrado ao Vite por meio do plugin `@tailwindcss/vite`.

A personalização do tema é realizada diretamente no arquivo `index.css`, utilizando a diretiva `@theme` para definir cores, tipografia e tokens visuais da interface.

---

## 📁 Estrutura do Projeto

```text
portal-aluno-redesign/
├── public/
│   └── preview.png
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Info.jsx
│   │   ├── Layout.jsx
│   │   ├── ParcelaCard.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Stat.jsx
│   │   ├── StatusPill.jsx
│   │   └── Voltar.jsx
│   │
│   ├── pages/
│   │   ├── Boletim.jsx
│   │   ├── Carteirinha.jsx
│   │   ├── Financeiro.jsx
│   │   ├── Frequencia.jsx
│   │   ├── Grade.jsx
│   │   ├── Historico.jsx
│   │   ├── HorasPac.jsx
│   │   ├── Inicio.jsx
│   │   ├── Negociacao.jsx
│   │   ├── SegundaChamada.jsx
│   │   ├── SituacaoCurricular.jsx
│   │   └── Turma.jsx
│   │
│   ├── data/
│   │   ├── boletim.js
│   │   ├── curriculo.js
│   │   ├── financeiro.js
│   │   ├── frequencia.js
│   │   ├── historico.js
│   │   ├── pac.js
│   │   └── turma.js
│   │
│   └── utils/
│       ├── estilos.js
│       └── format.js
│
├── index.html
├── package.json
└── README.md
```

---

## 💻 Como Rodar o Projeto

### Pré-requisitos

- Node.js
- npm

### Instalação

1. Clone o repositório:

```bash
git clone https://github.com/SEU_USUARIO/portal-aluno-redesign.git
```

2. Acesse a pasta:

```bash
cd portal-aluno-redesign
```

3. Instale as dependências:

```bash
npm install
```

4. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Acesse o endereço indicado no terminal.

### Scripts Disponíveis

```bash
npm run dev      # Inicia o servidor de desenvolvimento
npm run build    # Gera a versão de produção
npm run preview  # Visualiza a build de produção
npm run lint     # Analisa o código com ESLint
```

---

## 📋 Padrões de Commit

O projeto utiliza convenções de commits semânticos para manter o histórico de desenvolvimento organizado.

- `feat:` — implementação de novas funcionalidades.
- `fix:` — correção de problemas.
- `style:` — alterações visuais e de formatação.
- `refactor:` — melhorias na estrutura do código.
- `docs:` — alterações na documentação.
- `chore:` — tarefas de manutenção e configuração.

---

## 👩‍💻 Autora

**Érika Laiane**

Estudante de Análise e Desenvolvimento de Sistemas.  
Interessada em desenvolvimento Front-End, UI/UX Design e criação de interfaces digitais.

[![GitHub](https://img.shields.io/badge/GITHUB-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/erikalaiane)
[![LinkedIn](https://img.shields.io/badge/LINKEDIN-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/erika-laiane-azevedo)

---

<div align="center">

Desenvolvido com dedicação por Érika Laiane 🎨

**#ReactJS** | **#TailwindCSS** | **#FrontEnd** | **#UIDesign** | **#Redesign**

[⬆ Voltar ao topo](#-portal-do-aluno--redesign-conceitual)

</div>