# Cartão de Natal Interativo

Site estático pronto para publicar no **GitHub Pages** (sem necessidade de build).

## Estrutura
- `index.html` — página principal
- `styles.css` — estilos e animações
- `app.js` — contador de dias em tempo real (`new Date()` local) e interações
- `.nojekyll` — evita que o GitHub Pages ignore pastas/arquivos iniciados por ponto
- `audio.mp3` *(opcional)* — adicione o MP3 na raiz se quiser trilha sonora local

## Publicar no GitHub Pages
1. Crie um repositório no GitHub e envie os arquivos da raiz (não envie o `.zip` extraído como subpasta se quiser o site na raiz).
2. Vá em **Settings → Pages**.
3. Em **Build and deployment → Source**, selecione **Deploy from a branch**.
4. Escolha a branch (`main` ou `master`) e a pasta `/ (root)`, depois salve.
