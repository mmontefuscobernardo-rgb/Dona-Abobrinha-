# Pasta de Fotos & Logo - Dona Abobrinha 🥒

Esta pasta `/public/fotos` serve para armazenar a **Logo Oficial da Cliente** e as fotos reais dos produtos, bastidores da cozinha e receitas da Dona Abobrinha.

## 🏷️ Como Alterar a Logo Oficial da Cliente:

1. Salve o arquivo da logo da cliente nesta pasta com o nome **`logo.png`** (ou `logo.jpg`, `logo.svg`).
   - Caminho final: `/public/fotos/logo.png`
2. No arquivo `/src/data/photos.ts`, certifique-se de que a variável `logo` aponta para `/fotos/logo.png`:
   ```typescript
   export const PROJECT_PHOTOS = {
     logo: '/fotos/logo.png', // Logo da cliente na parte superior e rodapé
     // ...
   };
   ```

## 📸 Como Usar Suas Fotos Reais dos Produtos:

1. **Adicione os arquivos de imagem** nesta pasta `/public/fotos/` (por exemplo: `muffin-espinafre.jpg`, `hero-lanches.jpg`, `nossa-historia.jpg`).
2. **Atualize o arquivo de mapeamento**: abra `/src/data/photos.ts` e altere os caminhos correspondentes.

Exemplo em `/src/data/photos.ts`:
```typescript
export const PROJECT_PHOTOS = {
  logo: '/fotos/logo.png',
  hero: '/fotos/hero-lanches.jpg',
  story: '/fotos/nossa-historia.jpg',
  muffinEspinafre: '/fotos/muffin-espinafre.jpg',
};
```

---
*Dica: Para melhor performance na web, utilize imagens com fundo transparente (PNG/SVG) para a logo e formato JPG/WebP otimizado para fotos.*
