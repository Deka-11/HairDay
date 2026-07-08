# 💇 HairDay

Um desafio desenvolvido durante os estudos na **Rocketseat** com foco em criar uma aplicação web para agendamento de serviços de barbearia.

🔗 **[Acesse o HairDay](http://localhost:5178/)** *(Certifique-se de ter o servidor rodando com `pnpm dev`)*

## 📌 Sobre o Projeto

O HairDay é uma aplicação interativa que permite gerenciar agendamentos de cortes de cabelo. Com uma interface intuitiva, o usuário pode:

- 📅 Selecionar datas para agendamento
- ⏰ Escolher horários disponíveis (manhã, tarde e noite)
- 👤 Registrar o nome do cliente
- 📋 Visualizar a agenda com todos os cortes agendados

## 🛠️ Ferramentas Utilizadas

- **React 19** - Biblioteca para construção de interfaces
- **TypeScript** - Tipagem estática e segurança de código
- **Vite** - Build tool rápido e moderno
- **Tailwind CSS** - Estilização utilitária e responsiva
- **Phosphor React** - Ícones vetoriais de alta qualidade
- **PostCSS & Autoprefixer** - Processamento de CSS avançado

## 📚 O Que Aprendi

Durante o desenvolvimento deste projeto, pude consolidar e ampliar meus conhecimentos em:

✅ **Componentes React** - Criação de componentes reutilizáveis e bem estruturados  
✅ **Hooks Customizados** - Desenvolvimento de `useAppointments` para gerenciar estado global  
✅ **TypeScript** - Tipagem de props, estados e funções para código mais seguro  
✅ **Tailwind CSS** - Estilização eficiente com classes utilitárias  
✅ **Vite** - Entender o processo de build moderno e hot module replacement (HMR)  
✅ **Gerenciamento de Estado** - Manipulação de dados de agendamentos localmente  
✅ **Componentização** - Dividir a interface em componentes menores e reutilizáveis  
✅ **Responsividade** - Criar layouts que funcionam bem em diferentes tamanhos de tela  

## 🚀 Como Usar

### Instalação

```bash
# Clonar o repositório
cd HairDay

# Instalar dependências
pnpm install
```

### Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
pnpm dev
```

Acesse `http://localhost:5178/` no seu navegador.

### Build para Produção

```bash
# Compilar TypeScript e fazer build com Vite
pnpm build

# Visualizar preview da build
pnpm preview
```

## 📁 Estrutura do Projeto

```
src/
├── components/       # Componentes reutilizáveis
├── hooks/           # Hooks customizados
├── models/          # Modelos de dados (TypeScript)
├── assets/          # Imagens e ícones
├── App.tsx          # Componente principal
├── main.tsx         # Entrada da aplicação
└── index.css        # Estilos globais
```

## 💡 Tecnologias Destacadas

- **React Hooks**: `useState` para gerenciamento de estado local
- **Custom Hooks**: `useAppointments` para lógica de negócio reutilizável
- **Tailwind Classes**: Layout responsivo com `md:flex-row`, `min-h-screen`, etc.
- **TypeScript Types**: Tipagem forte em toda a aplicação

## 🎯 Próximos Passos

Possíveis melhorias futuras:
- Integração com banco de dados
- Autenticação de usuários
- Notificações de agendamento
- Persistência de dados com localStorage ou API
- Temas claros/escuros

---

**Desenvolvido como parte da jornada de aprendizado na Rocketseat** 🚀
