# 🎫 Bot de Tickets para Discord

Bot completo de sistema de tickets com painel de configuração via comandos slash.

## 📋 Funcionalidades

- ✅ Sistema de tickets com botões interativos
- ✅ Painel de configuração personalizável
- ✅ Comandos slash para administração
- ✅ Permissões automáticas para tickets
- ✅ Cargo de suporte configurável
- ✅ Categoria personalizada para tickets

## 🚀 Como Configurar

### 1. Criar o Bot no Discord

1. Acesse [Discord Developer Portal](https://discord.com/developers/applications)
2. Clique em "New Application"
3. Dê um nome ao seu bot
4. Vá em "Bot" no menu lateral
5. Clique em "Add Bot"
6. Copie o **Token** (você vai precisar dele)

### 2. Configurar Permissões

1. Vá em "OAuth2" > "URL Generator"
2. Selecione os scopes:
   - `bot`
   - `applications.commands`
3. Selecione as permissões:
   - Manage Channels
   - Send Messages
   - Embed Links
   - Read Message History
   - Use Slash Commands
4. Copie a URL gerada e abra no navegador para adicionar o bot ao seu servidor

### 3. Obter IDs Necessários

**Guild ID (ID do Servidor):**
1. Ative o Modo Desenvolvedor no Discord (Configurações > Avançado > Modo Desenvolvedor)
2. Clique com botão direito no seu servidor > Copiar ID

**Category ID (ID da Categoria):**
1. Crie uma categoria no seu servidor (ex: "📁 TICKETS")
2. Clique com botão direito na categoria > Copiar ID

**Support Role ID (ID do Cargo de Suporte):**
1. Crie um cargo para a equipe de suporte (ex: "@Suporte")
2. Clique com botão direito no cargo > Copiar ID

### 4. Configurar o Arquivo .env

1. Copie o arquivo `.env.example` e renomeie para `.env`
2. Preencha com suas informações:

```env
DISCORD_TOKEN=seu_token_do_bot_aqui
GUILD_ID=id_do_seu_servidor
TICKET_CATEGORY_ID=id_da_categoria_tickets
SUPPORT_ROLE_ID=id_do_cargo_suporte
```

### 5. Instalar Dependências

```bash
npm install
```

### 6. Iniciar o Bot

```bash
npm start
```

## 📝 Comandos Disponíveis

### `/ticket-setup`
Configura o sistema de tickets.

**Parâmetros:**
- `canal` - Canal onde o painel será enviado
- `categoria` - Categoria onde os tickets serão criados
- `cargo-suporte` - Cargo que terá acesso aos tickets

**Exemplo:**
```
/ticket-setup canal:#tickets categoria:📁 TICKETS cargo-suporte:@Suporte
```

### `/ticket-painel`
Personaliza o visual do painel de tickets.

**Parâmetros (todos opcionais):**
- `titulo` - Título do painel
- `descricao` - Descrição do painel
- `botao-texto` - Texto do botão

**Exemplo:**
```
/ticket-painel titulo:Suporte 24/7 descricao:Clique para falar conosco! botao-texto:Abrir Chamado
```

### `/ticket-enviar`
Envia o painel de tickets no canal configurado.

**Exemplo:**
```
/ticket-enviar
```

### `/ticket-fechar`
Fecha o ticket atual (use dentro de um canal de ticket).

**Exemplo:**
```
/ticket-fechar
```

## 🎯 Fluxo de Uso

1. **Configure o sistema:**
   ```
   /ticket-setup canal:#tickets categoria:📁 TICKETS cargo-suporte:@Suporte
   ```

2. **Personalize o painel (opcional):**
   ```
   /ticket-painel titulo:Central de Ajuda descricao:Estamos aqui para ajudar!
   ```

3. **Envie o painel:**
   ```
   /ticket-enviar
   ```

4. **Usuários clicam no botão** para abrir tickets

5. **Equipe de suporte** responde nos canais criados

6. **Feche o ticket** quando resolvido:
   ```
   /ticket-fechar
   ```
   Ou clique no botão "Fechar Ticket"

## 🔧 Estrutura do Projeto

```
discord-bot/
├── index.js          # Arquivo principal do bot
├── package.json      # Dependências
├── .env.example      # Exemplo de configuração
├── .env              # Suas configurações (criar)
└── README.md         # Este arquivo
```

## 🛠️ Tecnologias

- **Node.js** - Runtime JavaScript
- **Discord.js v14** - Biblioteca para Discord
- **dotenv** - Gerenciamento de variáveis de ambiente

## ⚠️ Observações

- O bot precisa ter permissões de **Administrador** ou as permissões específicas listadas acima
- A categoria de tickets precisa existir antes de configurar
- O cargo de suporte precisa existir antes de configurar
- Os tickets são criados com permissões automáticas (apenas o usuário e a equipe de suporte podem ver)

## 🐛 Problemas Comuns

**Bot não responde aos comandos:**
- Verifique se o bot está online
- Confirme que o GUILD_ID está correto
- Aguarde alguns minutos após adicionar o bot (comandos podem demorar para registrar)

**Erro ao criar ticket:**
- Verifique se a categoria existe
- Confirme que o bot tem permissão de "Gerenciar Canais"
- Verifique se o TICKET_CATEGORY_ID está correto

**Cargo de suporte não funciona:**
- Confirme que o SUPPORT_ROLE_ID está correto
- Verifique se o cargo existe no servidor

## 📄 Licença

MIT License - Sinta-se livre para usar e modificar!

## 💡 Suporte

Se tiver dúvidas ou problemas, verifique:
1. Se todas as variáveis do .env estão corretas
2. Se o bot tem as permissões necessárias
3. Se os IDs foram copiados corretamente (sem espaços extras)
