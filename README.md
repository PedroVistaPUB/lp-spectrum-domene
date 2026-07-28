# LP Domene Spectrum

Landing page de lançamento da linha Domene Spectrum — série limitada a 150 unidades,
com conversão para grupo de WhatsApp.

Stack: **Vite + React 18 + TypeScript + Tailwind CSS** (a mesma do Lovable, para importar sem conversão).

## Rodar localmente

```bash
npm install
npm run dev
```

## Estrutura

```
src/
  pages/Index.tsx            página completa, seção por seção
  components/
    SpectrumWaves.tsx        fundo animado de ondas (canvas)
    Faq.tsx                  acordeão de perguntas
    ui.tsx                   Eyebrow / Display / Section / Cta
  hooks/useReveal.ts         animação de entrada no scroll
  data/content.ts            TODO o texto e as listas — edite aqui
public/assets/               logo e foto
```

## O que ainda falta preencher

Tudo está centralizado em `src/data/content.ts`:

- `WHATSAPP_URL` — hoje é `"#"`. Trocar pelo link do grupo.
- `models[].size` — tamanhos reais de cada peça ("tamanho a confirmar").
- Fotos dos pratos e dos artistas — hoje são placeholders hachurados em `Index.tsx`.
- Player de áudio dos samples — bloco reservado na seção 03.
- Liga do metal — "a confirmar" na seção 02.

## ⚠️ Não refatore o SpectrumWaves

O canvas foi otimizado de propósito: meia resolução, glow via CSS blur (não `shadowBlur`),
teto de 30fps e pausa com a aba oculta. Sem isso, o scroll trava. Os comentários no
arquivo explicam cada decisão.
