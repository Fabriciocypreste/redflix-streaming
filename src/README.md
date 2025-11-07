# 🎬 RedFlix - Plataforma de Streaming Premium

![RedFlix Logo](https://i.imgur.com/your-logo.png)

## 📋 Descrição

RedFlix é uma plataforma completa de streaming desenvolvida com React, TypeScript e Tailwind CSS, integrada com a API do The Movie Database (TMDB) e sistema de canais ao vivo real.

## ✨ Principais Funcionalidades

### 🎥 **Conteúdo**
- **80+ Canais ao Vivo Reais** com logos e streams funcionais
- **Integração TMDB** para filmes e séries atualizados
- **Hero Slider** com destaques cinematográficos
- **Sistema de Favoritos** e Lista de Reprodução
- **Modo Kids** com conteúdo seguro

### 👤 **Autenticação & Perfis**
- Login e cadastro com Supabase Auth
- Seleção de múltiplos perfis
- 3 Planos de assinatura (Básico, Padrão, Premium)

### 📊 **Dashboards**
- **Dashboard do Usuário** com estatísticas pessoais
- **Dashboard Admin** completo com analytics
- **Performance Monitor** com Web Vitals em tempo real

### 🎨 **Design Premium**
- Interface cinematográfica inspirada na Netflix
- Glassmorphism e animações suaves
- Paleta vermelha (#E50914) da RedFlix
- Sistema de otimização de imagens (lazy loading, blur placeholders, CDN)

## 🚀 Tecnologias

- **Frontend**: React + TypeScript + Tailwind CSS
- **Backend**: Supabase (Auth, Database, Edge Functions)
- **APIs**: TMDB API, Canais ao Vivo
- **UI Components**: ShadCN/UI + Lucide Icons
- **Animações**: Motion (Framer Motion)
- **Charts**: Recharts

## 📦 Estrutura do Projeto

```
redflix/
├── components/          # 34 componentes React
│   ├── admin/          # 7 componentes de administração
│   ├── ui/             # 38 componentes ShadCN
│   └── figma/          # Componentes de assets
├── utils/              # Utilitários (TMDB, Cache, Supabase)
├── supabase/           # Backend e Edge Functions
├── styles/             # CSS global
└── imports/            # Assets e SVGs
```

## 🔧 Instalação

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/redflix.git
cd redflix
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto:

```env
# TMDB API
VITE_TMDB_API_KEY=sua_chave_tmdb

# Supabase
VITE_SUPABASE_URL=sua_url_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_publica_supabase
```

### 4. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

## 🔑 Obtendo as Chaves de API

### TMDB API Key
1. Acesse [themoviedb.org](https://www.themoviedb.org/)
2. Crie uma conta gratuita
3. Vá em **Configurações → API**
4. Solicite uma chave de API

### Supabase
1. Acesse [supabase.com](https://supabase.com/)
2. Crie um novo projeto
3. Copie a URL e a chave pública do projeto
4. Configure a autenticação conforme necessário

## 📺 Sistema de Canais

O sistema de canais carrega automaticamente 80+ canais do arquivo `canais.txt` hospedado no GitHub, incluindo:

- Canais de notícias (CNN, GloboNews, etc.)
- Canais de esportes (ESPN, SporTV, etc.)
- Canais de entretenimento (Telecine, HBO, etc.)
- Canais infantis (Discovery Kids, Cartoon Network, etc.)

## 🎯 Funcionalidades Implementadas

✅ Sistema completo de autenticação  
✅ 3 planos de assinatura  
✅ Perfis de usuário múltiplos  
✅ 80+ canais ao vivo com logos reais  
✅ Player de vídeo full-screen  
✅ Sistema de favoritos e listas  
✅ Busca em tempo real  
✅ Dashboard do usuário com estatísticas  
✅ Dashboard administrativo completo  
✅ Performance monitor com Web Vitals  
✅ Otimização de imagens (lazy load, blur, CDN)  
✅ Design responsivo premium  

## 📄 Documentação Adicional

- [ADMIN_DASHBOARD_README.md](./ADMIN_DASHBOARD_README.md) - Dashboard administrativo
- [USER_DASHBOARD_README.md](./USER_DASHBOARD_README.md) - Dashboard do usuário
- [CHANNELS_SYSTEM_README.md](./CHANNELS_SYSTEM_README.md) - Sistema de canais
- [IMAGE_OPTIMIZATION_README.md](./IMAGE_OPTIMIZATION_README.md) - Otimização de imagens
- [REDFLIX_DESIGN_README.md](./REDFLIX_DESIGN_README.md) - Guia de design

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

## 📝 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido com ❤️ para a RedFlix

---

**🎬 RedFlix - Sua experiência de streaming premium**
