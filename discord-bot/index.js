import { Client, GatewayIntentBits, REST, Routes, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, ChannelType, PermissionFlagsBits } from 'discord.js';
import dotenv from 'dotenv';

dotenv.config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

// Configurações do sistema de tickets (armazenadas em memória)
const ticketConfig = {
  channelId: null,
  messageId: null,
  categoryId: process.env.TICKET_CATEGORY_ID,
  supportRoleId: process.env.SUPPORT_ROLE_ID,
  title: '🎫 Sistema de Tickets',
  description: 'Clique no botão abaixo para abrir um ticket e receber suporte da nossa equipe!',
  buttonLabel: 'Abrir Ticket',
  buttonEmoji: '🎫',
};

// Comandos Slash
const commands = [
  {
    name: 'ticket-setup',
    description: 'Configura o painel de tickets',
    options: [
      {
        name: 'canal',
        description: 'Canal onde o painel será enviado',
        type: 7, // CHANNEL
        required: true,
      },
      {
        name: 'categoria',
        description: 'Categoria onde os tickets serão criados',
        type: 7, // CHANNEL
        required: true,
      },
      {
        name: 'cargo-suporte',
        description: 'Cargo que terá acesso aos tickets',
        type: 8, // ROLE
        required: true,
      },
    ],
  },
  {
    name: 'ticket-painel',
    description: 'Personaliza o painel de tickets',
    options: [
      {
        name: 'titulo',
        description: 'Título do painel',
        type: 3, // STRING
        required: false,
      },
      {
        name: 'descricao',
        description: 'Descrição do painel',
        type: 3, // STRING
        required: false,
      },
      {
        name: 'botao-texto',
        description: 'Texto do botão',
        type: 3, // STRING
        required: false,
      },
    ],
  },
  {
    name: 'ticket-enviar',
    description: 'Envia o painel de tickets no canal configurado',
  },
  {
    name: 'ticket-fechar',
    description: 'Fecha o ticket atual',
  },
];

// Registrar comandos
async function registerCommands() {
  try {
    const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);
    
    console.log('🔄 Registrando comandos slash...');
    
    await rest.put(
      Routes.applicationGuildCommands(client.user.id, process.env.GUILD_ID),
      { body: commands }
    );
    
    console.log('✅ Comandos registrados com sucesso!');
  } catch (error) {
    console.error('❌ Erro ao registrar comandos:', error);
  }
}

// Evento: Bot pronto
client.once('ready', async () => {
  console.log(`✅ Bot online como ${client.user.tag}`);
  await registerCommands();
});

// Evento: Interações (comandos e botões)
client.on('interactionCreate', async (interaction) => {
  // Comandos Slash
  if (interaction.isChatInputCommand()) {
    const { commandName } = interaction;

    // Comando: /ticket-setup
    if (commandName === 'ticket-setup') {
      if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
        return interaction.reply({
          content: '❌ Você precisa ser administrador para usar este comando!',
          ephemeral: true,
        });
      }

      const channel = interaction.options.getChannel('canal');
      const category = interaction.options.getChannel('categoria');
      const supportRole = interaction.options.getRole('cargo-suporte');

      if (category.type !== ChannelType.GuildCategory) {
        return interaction.reply({
          content: '❌ A categoria precisa ser do tipo "Categoria"!',
          ephemeral: true,
        });
      }

      ticketConfig.channelId = channel.id;
      ticketConfig.categoryId = category.id;
      ticketConfig.supportRoleId = supportRole.id;

      await interaction.reply({
        content: `✅ Configuração salva!\n\n📌 **Canal:** ${channel}\n📁 **Categoria:** ${category.name}\n👥 **Cargo Suporte:** ${supportRole}\n\nUse \`/ticket-enviar\` para enviar o painel!`,
        ephemeral: true,
      });
    }

    // Comando: /ticket-painel
    if (commandName === 'ticket-painel') {
      if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
        return interaction.reply({
          content: '❌ Você precisa ser administrador para usar este comando!',
          ephemeral: true,
        });
      }

      const title = interaction.options.getString('titulo');
      const description = interaction.options.getString('descricao');
      const buttonText = interaction.options.getString('botao-texto');

      if (title) ticketConfig.title = title;
      if (description) ticketConfig.description = description;
      if (buttonText) ticketConfig.buttonLabel = buttonText;

      await interaction.reply({
        content: `✅ Painel personalizado!\n\n**Título:** ${ticketConfig.title}\n**Descrição:** ${ticketConfig.description}\n**Botão:** ${ticketConfig.buttonLabel}`,
        ephemeral: true,
      });
    }

    // Comando: /ticket-enviar
    if (commandName === 'ticket-enviar') {
      if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
        return interaction.reply({
          content: '❌ Você precisa ser administrador para usar este comando!',
          ephemeral: true,
        });
      }

      if (!ticketConfig.channelId) {
        return interaction.reply({
          content: '❌ Configure o sistema primeiro com `/ticket-setup`!',
          ephemeral: true,
        });
      }

      const channel = await client.channels.fetch(ticketConfig.channelId);

      const embed = new EmbedBuilder()
        .setTitle(ticketConfig.title)
        .setDescription(ticketConfig.description)
        .setColor('#5865F2')
        .setFooter({ text: 'Sistema de Tickets' })
        .setTimestamp();

      const button = new ButtonBuilder()
        .setCustomId('open_ticket')
        .setLabel(ticketConfig.buttonLabel)
        .setEmoji(ticketConfig.buttonEmoji)
        .setStyle(ButtonStyle.Primary);

      const row = new ActionRowBuilder().addComponents(button);

      const message = await channel.send({
        embeds: [embed],
        components: [row],
      });

      ticketConfig.messageId = message.id;

      await interaction.reply({
        content: `✅ Painel enviado em ${channel}!`,
        ephemeral: true,
      });
    }

    // Comando: /ticket-fechar
    if (commandName === 'ticket-fechar') {
      if (!interaction.channel.name.startsWith('ticket-')) {
        return interaction.reply({
          content: '❌ Este comando só pode ser usado em canais de ticket!',
          ephemeral: true,
        });
      }

      const embed = new EmbedBuilder()
        .setTitle('🔒 Ticket Fechado')
        .setDescription(`Ticket fechado por ${interaction.user}`)
        .setColor('#ED4245')
        .setTimestamp();

      await interaction.reply({ embeds: [embed] });

      setTimeout(async () => {
        await interaction.channel.delete();
      }, 5000);
    }
  }

  // Botão: Abrir Ticket
  if (interaction.isButton()) {
    if (interaction.customId === 'open_ticket') {
      await interaction.deferReply({ ephemeral: true });

      const guild = interaction.guild;
      const member = interaction.member;

      // Verificar se já tem ticket aberto
      const existingTicket = guild.channels.cache.find(
        (ch) => ch.name === `ticket-${member.user.username.toLowerCase()}` && ch.type === ChannelType.GuildText
      );

      if (existingTicket) {
        return interaction.editReply({
          content: `❌ Você já tem um ticket aberto: ${existingTicket}`,
        });
      }

      // Criar canal de ticket
      const ticketChannel = await guild.channels.create({
        name: `ticket-${member.user.username.toLowerCase()}`,
        type: ChannelType.GuildText,
        parent: ticketConfig.categoryId,
        permissionOverwrites: [
          {
            id: guild.id,
            deny: [PermissionFlagsBits.ViewChannel],
          },
          {
            id: member.id,
            allow: [
              PermissionFlagsBits.ViewChannel,
              PermissionFlagsBits.SendMessages,
              PermissionFlagsBits.ReadMessageHistory,
            ],
          },
          {
            id: ticketConfig.supportRoleId,
            allow: [
              PermissionFlagsBits.ViewChannel,
              PermissionFlagsBits.SendMessages,
              PermissionFlagsBits.ReadMessageHistory,
            ],
          },
        ],
      });

      const welcomeEmbed = new EmbedBuilder()
        .setTitle('🎫 Ticket Criado')
        .setDescription(
          `Olá ${member}!\n\nObrigado por abrir um ticket. Nossa equipe de suporte responderá em breve.\n\nDescreva seu problema ou dúvida abaixo.`
        )
        .setColor('#57F287')
        .setTimestamp();

      const closeButton = new ButtonBuilder()
        .setCustomId('close_ticket')
        .setLabel('Fechar Ticket')
        .setEmoji('🔒')
        .setStyle(ButtonStyle.Danger);

      const row = new ActionRowBuilder().addComponents(closeButton);

      await ticketChannel.send({
        content: `${member} <@&${ticketConfig.supportRoleId}>`,
        embeds: [welcomeEmbed],
        components: [row],
      });

      await interaction.editReply({
        content: `✅ Ticket criado: ${ticketChannel}`,
      });
    }

    // Botão: Fechar Ticket
    if (interaction.customId === 'close_ticket') {
      const embed = new EmbedBuilder()
        .setTitle('🔒 Ticket Fechado')
        .setDescription(`Ticket fechado por ${interaction.user}`)
        .setColor('#ED4245')
        .setTimestamp();

      await interaction.reply({ embeds: [embed] });

      setTimeout(async () => {
        await interaction.channel.delete();
      }, 5000);
    }
  }
});

// Login
client.login(process.env.DISCORD_TOKEN);
