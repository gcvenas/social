# Social NITE

Social NITE é uma rede social moderna, construída com foco em simplicidade, performance e experiência do usuário. Este projeto permite que usuários criem postagens de texto, imagem ou vídeo, interajam com outros usuários e explorem conteúdo de forma intuitiva e agradável.

---

## Objetivo do Projeto

O objetivo principal do Social NITE é criar uma plataforma social **leve e moderna** para o networking da UNIJORGE, combinando as melhores práticas de desenvolvimento frontend e backend. Fornecendo aos usuários:

- Um feed dinâmico de postagens;
- Criação fácil de postagens com mídia e acesso instántáneo;
- Experiência interativa com perfis, grupos e eventos (em desenvolvimento);
- Uma arquitetura escalável e preparada para integrações futuras.

---

## Tecnologias Utilizadas

O projeto é fullstack e utiliza as seguintes tecnologias:

### Frontend
- **React + TailwindCSS** com **Vite**

### Backend
- **Node.js + Express**
- **Prisma ORM** com **MariaDB**

### Ferramentas e Integrações
- Axios para chamadas HTTP
- Sistema de upload de arquivos (imagem/vídeo)
- Preparado para Docker e Kubernetes (futuramente)

---

## Funcionalidades Atuais

- Cadastro e autenticação de usuários (mock ou JWT)
- Feed de postagens em tempo real
- Criação de postagens com:
  - Texto
  - Imagem
  - Vídeo
- Pré-visualização de mídia antes de publicar
- Barra de progresso de upload
- Navegação básica entre páginas: Feed e Novo Post

---

## Funcionalidades Futuras

- Perfis de usuário detalhados
- Sistema de curtidas e comentários
- Grupos e eventos
- Notificações em tempo real
- Sistema de mensagens privadas
- Integração com APIs externas para enriquecimento de conteúdo
- Otimização de performance e SEO
- Deploy completo em Docker/Kubernetes

---

## Como Rodar o Projeto

```
npm install -g yarn
yarn install
yarn dev
```

### Para Rodar o Frontend Separadamente

```
yarn install
yarn workspace frontend dev
```

### Para Rodar o Backend Separadamente

```
yarn install
yarn workspace backend dev
```
