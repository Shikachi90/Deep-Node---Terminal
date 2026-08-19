# 🚀 DeepNode

> Um roguelike de mineração espacial, direto no terminal.

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![Node](https://img.shields.io/badge/node-%3E%3D18-green)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## 📖 Sobre o projeto

**DeepNode** é um jogo roguelike de mineração espacial que roda **100% no terminal**, feito em Node.js. Você pousa em planetas desconhecidos para explorar e coletar recursos, decidindo a cada passo entre continuar arriscando por mais recompensa ou voltar em segurança com o que já conseguiu — se você morrer ou ficar sem oxigênio no meio do caminho, perde tudo que estava carregando naquela expedição.

Esse é um projeto pessoal de aprendizado, feito com foco em backend/lógica de jogo em JavaScript puro, sem interface gráfica — só terminal, texto e algumas cores.

---

## ✨ Funcionalidades

O que já está funcionando:

- 🗺️ **Mapa em grid** do planeta, gerado semi-aleatoriamente, navegável por coordenada (ex: `F2`)
- 📍 Confirmação de destino antes de viajar até um local, mostrando o que tem lá
- ⛏️ **Sistema de coleta de recursos** com raridade, estoque limitado por local e esgotamento visível no mapa (%)
- 🎒 **Inventário interativo**, mostrando descrição e quantidade de cada item coletado
- 💨 HUD com vida e oxigênio, atualizado em tempo real
- 🎨 Interface colorida no terminal para facilitar a leitura das informações

O que ainda está por vir:

- 🔎 Ação de **Investigar** dentro dos locais
- 🚀 Sistema de **extração** (voltar em segurança com os recursos coletados)
- 🛠️ **Nave-mãe** — hub entre expedições, onde os recursos viram upgrades permanentes
- 🌌 Mais tipos de local, perigos e eventos aleatórios
- 💅 Mais polimento visual (efeitos de digitação, spinners, etc)

---

## 🛠️ Tecnologias utilizadas

- **[Node.js](https://nodejs.org/)** — runtime do jogo
- **[Inquirer](https://www.npmjs.com/package/inquirer)** — menus interativos no terminal
- **[Chalk](https://www.npmjs.com/package/chalk)** — cores e estilos no texto

---

## ▶️ Como jogar

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado (versão 18 ou superior recomendada)

### Passo a passo

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/deepnode.git

# Entre na pasta do projeto
cd deepnode

# Instale as dependências
npm install

# Rode o jogo
npm run dev
```

Depois disso, é só seguir as instruções que aparecem no terminal.

---

## 🎮 Como o jogo funciona

1. Você pousa em um planeta e vê o mapa do setor, com símbolos representando locais diferentes (floresta, veio de minério, nave destruída, caverna, entre outros).
2. Digite a coordenada de um local (ex: `F2`) para se deslocar até lá.
3. Dentro do local, escolha entre coletar recursos, investigar, olhar seu inventário ou voltar ao mapa.
4. Cada local tem um estoque limitado — quanto mais você coleta, menos sobra, até esgotar por completo.
5. A qualquer momento, decida se quer continuar explorando (mais risco, mais recompensa) ou extrair com segurança levando o que já conseguiu.
6. Os recursos extraídos com sucesso ficam disponíveis na nave-mãe para melhorar seu equipamento na próxima expedição.

---

## 🗺️ Roadmap

- [x] Geração do mapa em grid
- [x] Navegação por coordenada
- [x] Sistema de coleta com raridade e estoque limitado
- [x] Inventário interativo
- [ ] Ação de Investigar
- [ ] Sistema de extração
- [ ] Nave-mãe e upgrades permanentes
- [ ] Mais biomas/tipos de local
- [ ] Eventos aleatórios e perigos
- [ ] Polimento visual (efeitos, animações de texto)

---

## 📌 Status

Este projeto está em **desenvolvimento ativo** como um estudo pessoal de lógica de jogo, geração procedural simples e interfaces de terminal em Node.js. Funcionalidades e estrutura podem mudar bastante conforme o projeto evolui.

---

## 📄 Licença

Este projeto está sob a licença MIT — sinta-se à vontade para explorar o código.

---

<p align="center">Feito com 🪐 e muito café, no terminal.</p>
