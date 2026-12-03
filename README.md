# 🎧 Cozy Vibe Sounds + 🥚 Digital Monster V-Pet

Aplicação web minimalista (PWA) para foco, estudo e descanso com mixer de sons ambientes, player de música integrado e um emulador retrô fiel do **Bandai Digital Monster Ver. 1** em tela LCD matricial.

---

## 🛠️ Stack e Ferramentas Utilizadas

* **Infraestrutura & CLI:** Debian Linux (`/srv/meu-site/`), Bash, Python 3 (edições cirúrgicas via terminal), GNU `sed` / `find`.
* **Versionamento & Deploy:** Git, GitHub, GitHub Pages e GitHub CLI (`gh`).
* **Frontend Puro (Zero Dependências):** HTML5, CSS3 (*Glassmorphism*, layout responsivo PC/Mobile, `image-rendering: pixelated`) e JavaScript Vanilla ES6+.
* **APIs Nativas do Navegador:**
  * **Canvas 2D API:** Tela LCD matricial `160×96`, sprites 16×16 ponto a ponto, mini-game de treino, batalhas e diálogos retrô.
  * **Web Audio API (`AudioContext`):** Síntese em tempo real de efeitos 8-bit, *cries* dos Digimons e sons ambientes contínuos.
  * **Web Storage (`localStorage`) + Base64:** Save automático no navegador e exportação/importação por código.
  * **Service Worker (`sw.js`):** Cache offline e instalação como PWA.

---

## 📁 Estrutura de Arquivos (`/srv/meu-site/`)

* `index.html` — Página principal, player de áudio, mixer de ambientes, HUD com ocultação automática em 30s e carcaça do V-Pet.
* `playlists.js` — Índice automático de faixas e pacotes de música (gerado durante a publicação).
* `sw.js` — Service Worker responsável pelo cache offline do PWA.
* `bandai_sprites.js` — Matriz de sprites 16×16 (2 quadros de animação) dos Digimons do *Digital Monster Ver. 1*.
* `bandai_vpet.js` — Motor completo do V-Pet (evolução, corações de Fome/Força, DP, luzes, doença, treino, coliseu e álbum).
* `sfx.js` — Motor de áudio retrô 8-bit e *cries* via Web Audio API.
* `README.md` — Documentação técnica e guia de operação do projeto.

---

## ⚡ Comandos e Aliases do Servidor

### Comandos Customizados
* `publicar` — Atualiza o índice de músicas (`playlists.js`), renova a versão de cache no `sw.js`, cria um commit no Git e envia (`git push`) para o GitHub Pages.
* `gerarbkup` — Cria uma cópia de segurança datada do `index.html` dentro de `~/backup-do-site/`.

### Comandos Úteis de Manutenção e Restauração
```bash
# Ver os últimos commits publicados
git -C /srv/meu-site log --oneline -n 10

# Restaurar um arquivo específico para uma versão anterior do Git
git -C /srv/meu-site checkout <HASH_DO_COMMIT> -- index.html bandai_vpet.js

# Listar backups salvos fora do repositório
ls -lht ~/backup-do-site/

# Forçar atualização de cache do PWA e publicar
sed -i "s/cozy-vibe-[^'\"]*/cozy-vibe-v\$(date +%s)/" /srv/meu-site/sw.js && publicar
```

---

## 🎮 Manual Rápido — Digital Monster Ver. 1

* **Botões Físicos:**
  * **`A`:** Selecionar / Confirmar / Acertar alvo no treino.
  * **`B`:** Voltar / Cancelar / Mutar ou ativar som (na tela principal).
  * **`C`:** Pular para o próximo ícone / Navegar entre páginas (*Scroll*).
* **Ícones da Tela LCD:** `📊 Status` • `🍖 Alimentar (Carne / Vitamina)` • `🏋️ Treinar` • `⚔️ Coliseu` • `🚽 Limpar` • `💡 Luz (Acesa / Apagada)` • `💉 Curar` • `📣 Indicador de Chamado`.
* **Linha Evolutiva:** `Digitama` → `Botamon` → `Koromon` → `Agumon` / `Betamon` → `Greymon`, `Tyranomon`, `Devimon`, `Meramon`, `Airdramon`, `Seadramon`, `Numemon` → `MetalGreymon`, `Mamemon`, `Monzaemon`.

### Aliases Detectados no `~/.bashrc`
```bash
alias ls='ls --color=auto'
alias gerarbkup="mkdir -p ~/backup-do-site && ARQ=~/backup-do-site/index.html.\$(date +%F_%H%M%S).bkp && cp /srv/meu-site/index.html \"\$ARQ\" && ls -1t ~/backup-do-site/*.bkp | tail -n +6 | xargs -r rm -f && echo \"Backup salvo: \$ARQ (Total mantido: \$(ls -1 ~/backup-do-site/*.bkp | wc -l))/5)\""
alias attplaylist="/srv/meu-site-admin/atualizar-playlist.sh"
alias publicar="/srv/meu-site-admin/publicar.sh"
alias gerarresumo="/srv/meu-site-admin/gerar-resumo.sh"
```
