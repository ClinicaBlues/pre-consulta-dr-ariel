/* ============================================================================
   DR. ARIEL DOMINIANNI — PRÉ-CONSULTA ONLINE · arquivo de configuração
   ----------------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado no dia a dia.
   Altere apenas o que está entre aspas.
   ========================================================================== */

window.PRE_CONFIG = {

  // URL do robô (Google Apps Script) que recebe a ficha e manda o resumo
  // por e-mail para o Dr. Ariel. Passo a passo no LEIA-ME.md.
  // Enquanto estiver vazio, a página funciona em MODO DE TESTE (não envia nada).
  endpointUrl: "https://script.google.com/macros/s/AKfycbzZdkGDwXJRijCSw4mcRbg1Vlak3CNOVCSqPaZFHfKDcKlmGtsjv_XT4SgY06rPt5ifPQ/exec",

  // Senha simples entre o site e o robô. Precisa ser IGUAL à WRITE_KEY do Code.gs.
  writeKey: "ariel-pre-2026",

  doctorName: "Dr. Ariel Dominianni",
  doctorShort: "Dr. Ariel",
  crm: "CRM-MG 80541",
  tagline: "Emagrecimento, menopausa e saúde hormonal",
  address: "UNYT Buritis · R. Rubens Caporali Ribeiro, 685, loja 07 · Belo Horizonte / MG",
  online: "Consulta presencial em BH e online para todo o Brasil",

  // Fotos (podem ser trocadas por arquivos da pasta img/, ex.: "img/ariel.jpg")
  photoRound: "https://static.wixstatic.com/media/fedaa2_eafb3675d5da46e480d6fb818789d5b0~mv2.jpg/v1/fill/w_240,h_240,al_t,q_85,enc_auto/ariel.jpg",
  photoHero:  "https://static.wixstatic.com/media/18c39d_53e389bb209e4f36b4c00d515d43f1b8~mv2.png/v1/fill/w_576,h_720,al_c,q_90,enc_auto/ariel.png",

  // WhatsApp do consultório para quem tiver dúvida (só dígitos: 55 + DDD + número)
  supportWhatsapp: "5531990608833",

  siteUrl: "https://www.drarieldominianni.com/",

  // Link da política de privacidade (LGPD). Deixe "" se não houver.
  privacyUrl: ""
};
