/**
 * Tira os prints dos projetos do portfólio e salva em public/projetos/ (WebP).
 *
 *   npm run prints
 *
 * Para cada site gera:
 *   <nome>-desktop.webp      1440x900  (print do computador)
 *   <nome>-desktop-720.webp   720x450  (versão leve usada no card)
 *   <nome>-celular.webp       390x844  (print do celular)
 *
 * Usa o Google Chrome instalado no computador (channel: "chrome"), então não
 * precisa baixar navegador. A conversão para WebP é feita pelo próprio Chrome.
 */
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const SITES = [
  { nome: "vexfo", url: "https://vexfo.com.br/" },
  { nome: "evelle-beatriz", url: "https://evellebeatriz-estetica.netlify.app/" },
  { nome: "priscilla-martins", url: "https://priscillamartinsestetica.netlify.app/" },
];

const PASTA = path.join(process.cwd(), "public", "projetos");
const ESPERA_ANIMACOES = 3500; // ms depois do carregamento, para as animações de entrada terminarem
const QUALIDADE = 0.8;

fs.mkdirSync(PASTA, { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });

/** Converte um PNG em WebP (opcionalmente redimensionado) usando o canvas do Chrome. */
const conversor = await browser.newPage();
async function paraWebp(png, largura, altura) {
  const dataUrl = await conversor.evaluate(
    async ({ b64, largura, altura, qualidade }) => {
      const img = new Image();
      img.src = "data:image/png;base64," + b64;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = largura ?? img.naturalWidth;
      canvas.height = altura ?? img.naturalHeight;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return canvas.toDataURL("image/webp", qualidade);
    },
    { b64: png.toString("base64"), largura, altura, qualidade: QUALIDADE },
  );
  return Buffer.from(dataUrl.split(",")[1], "base64");
}

async function print(url, opcoes) {
  const contexto = await browser.newContext({ ...opcoes, reducedMotion: "no-preference" });
  const page = await contexto.newPage();
  await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(ESPERA_ANIMACOES);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  const png = await page.screenshot({ type: "png" }); // só a área visível (a "tela inicial")
  await contexto.close();
  return png;
}

for (const { nome, url } of SITES) {
  const desktop = await print(url, { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const celular = await print(url, {
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
    userAgent:
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  });

  const arquivos = {
    [`${nome}-desktop.webp`]: await paraWebp(desktop),
    [`${nome}-desktop-720.webp`]: await paraWebp(desktop, 720, 450),
    [`${nome}-celular.webp`]: await paraWebp(celular),
  };
  for (const [arquivo, dados] of Object.entries(arquivos)) {
    fs.writeFileSync(path.join(PASTA, arquivo), dados);
    console.log(`✓ public/projetos/${arquivo}  ${(dados.length / 1024).toFixed(1)} KB`);
  }
}

await browser.close();
