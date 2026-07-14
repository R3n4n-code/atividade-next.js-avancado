# 📝 Blog Next.js

Projeto de um blog desenvolvido com **Next.js**, utilizando **TypeScript**, **CSS Modules** e **CrudCrud** como API para armazenamento dos artigos.

O sistema permite listar artigos, visualizar seus detalhes por meio de **rotas dinâmicas** utilizando **Slug** e consumir os dados de uma API externa.

---

# 🚀 Tecnologias Utilizadas

- Next.js
- React
- TypeScript
- CSS Modules
- Fetch API
- CrudCrud
- JSON (dados mockados)
- Slug (rotas dinâmicas)

---

# ✨ Funcionalidades

- 📄 Listagem de artigos.
- 🔍 Página de detalhes para cada artigo.
- 🔗 Navegação utilizando **Slug**.
- 🌐 Consumo de API externa (CrudCrud).
- 📦 População automática da API utilizando dados mockados.
- 📱 Layout responsivo.

---

# 📂 Estrutura do Projeto

```
# 📂 Estrutura do Projeto

```text
src/
├── app/
│   ├── api/
│   │   └── artigos/
│   │       └── ArtigosAPI.ts
│   ├── artigos/
│   │   ├── [slug]/
│   │   │   ├── DetalheArtigo.module.css
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── componentes/
│   │   ├── CorpoArtigo/
│   │   ├── Footer/
│   │   ├── Grid/
│   │   └── Header/
│   ├── data/
│   ├── home.module.css
│   ├── layout.tsx
│   └── page.tsx
├── styles/
└── Types/
    └── types.ts
```

---

# ⚙️ Como executar o projeto

## 1. Clone o repositório

```bash
git clone URL_DO_REPOSITORIO
```

## 2. Entre na pasta do projeto

```bash
cd nome-do-projeto
```

## 3. Instale as dependências

```bash
npm install
```

## 4. Execute a aplicação

```bash
npm run dev
```

Acesse:

```
http://localhost:3000
```

---

# 🔗 Configurando o CrudCrud

O CrudCrud gera uma URL exclusiva e temporária para cada usuário.

Antes de executar o projeto é necessário gerar uma nova URL.

## 1. Acesse

https://crudcrud.com/

## 2. Copie a URL gerada

Exemplo:

```
https://crudcrud.com/api/SEU_TOKEN/artigos
```

## 3. No projeto, procure pela constante:

```ts
const API = "https://crudcrud.com/api/SEU_TOKEN/artigos";
```

## 4. Substitua pela URL criada no seu CrudCrud.

Exemplo:

```ts
const API = "https://crudcrud.com/api/123456789abcdef/artigos";
```

---

# 📚 Conceitos Aplicados

- Componentização
- Rotas Dinâmicas
- Slug
- Server Components
- Fetch API
- Consumo de API REST
- CSS Modules
- Manipulação de JSON
- Organização de Projeto
- Renderização no Next.js

---

# 👨‍💻 Autor

Desenvolvido por **Renan Mezzacapa**.