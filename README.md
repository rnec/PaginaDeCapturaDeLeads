# Página de Captura de Leads - Gradiente VwapBands

Uma página de captura de leads moderna e responsiva para o produto Gradiente VwapBands do MetaTrader 5.

## 🚀 Características

- **Design Moderno**: Interface com gradiente verde-azul escuro inspirada na identidade visual do produto
- **Formulário Responsivo**: Campos para Nome, E-mail e WhatsApp com validação
- **Integração com Webhook**: Envio automático dos dados para o Make.com
- **Animações Suaves**: Transições e efeitos visuais para melhor experiência do usuário
- **Modal de Sucesso**: Confirmação visual após cadastro bem-sucedido
- **Totalmente Responsivo**: Funciona perfeitamente em dispositivos móveis e desktop

## 📋 Campos do Formulário

- **Nome**: Nome completo do usuário
- **E-mail**: Endereço de e-mail válido
- **WhatsApp**: Número de telefone com máscara automática
- **Timestamp**: Data e hora automática do cadastro
- **Source**: URL do webhook (preenchido automaticamente)

## 🔗 Webhook

A página envia os dados para o webhook:
```
https://hook.us2.make.com/wehw2pamu5k42fvhomjxt32k746iw52h
```

## 🛠️ Tecnologias Utilizadas

- HTML5
- CSS3 (com Flexbox e Grid)
- JavaScript (ES6+)
- Google Fonts (Inter)
- Animações CSS e JavaScript

## 📱 Responsividade

- **Desktop**: Layout em duas colunas (brand + formulário)
- **Tablet**: Layout adaptativo com elementos centralizados
- **Mobile**: Layout em coluna única otimizado para touch

## 🎨 Design

- **Imagem Principal**: Imagem completa do Gradiente VwapBands com MetaTrader 5
- **Formulário**: Design glassmorphism com efeitos de transparência
- **Efeitos**: Sombras, gradientes e animações suaves
- **Responsividade**: Adaptação automática para todos os dispositivos

## 🚀 Como Usar

1. Abra o arquivo `index.html` em um navegador web
2. Preencha o formulário com as informações solicitadas
3. Clique em "Cadastrar"
4. Os dados serão enviados automaticamente para o webhook
5. Uma mensagem de sucesso será exibida

## 📁 Estrutura de Arquivos

```
PaginaDeCapturaDeLeads/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Lógica JavaScript
├── images/             # Pasta de imagens
│   └── Gradiente VwapBands Lead.png  # Imagem principal
└── README.md           # Este arquivo
```

## 🔧 Personalização

### Cores
As cores principais podem ser alteradas no arquivo `styles.css`:
- Verde principal: `#4ade80`
- Azul principal: `#3b82f6`
- Amarelo/dourado: `#fbbf24`

### Webhook
Para alterar o webhook, edite a URL no arquivo `script.js` na linha:
```javascript
const response = await fetch('SUA_URL_AQUI', {
```

### Textos
Todos os textos podem ser editados diretamente no arquivo `index.html`.

## 🌐 Hospedagem

Para usar em produção:
1. Faça upload dos arquivos para seu servidor web
2. Certifique-se de que o webhook está configurado corretamente
3. Teste o formulário em diferentes dispositivos

## 📊 Monitoramento

O webhook receberá os dados no formato JSON:
```json
{
  "nome": "Nome do Usuário",
  "email": "usuario@email.com",
  "whatsapp": "(11) 99999-9999",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "source": "https://hook.us2.make.com/wehw2pamu5k42fvhomjxt32k746iw52h"
}
```

## 🤝 Suporte

Para dúvidas ou problemas:
- Verifique o console do navegador para erros JavaScript
- Confirme se o webhook está funcionando
- Teste a conectividade de rede

---

**Desenvolvido para Gradiente VwapBands** 🚀