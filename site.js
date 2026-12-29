/*
 * Medeiros Cabral: código de atendimento nos links do WhatsApp.
 *
 * 1. Quando o visitante chega por um anúncio do Google, o endereço traz o
 *    parâmetro gclid. O site gera um código curto (ex.: MC7F3K) e guarda os
 *    dois no navegador por 90 dias.
 * 2. Se ENDPOINT estiver preenchido, o par código + gclid é enviado uma vez
 *    para a planilha. Nenhum dado pessoal é enviado.
 * 3. Todos os links com data-wa (e wa.me) recebem o código no fim da mensagem.
 * 4. No clique, envia o evento "whatsapp_click" para o dataLayer (GTM).
 */
(function () {
  "use strict";

  var ENDPOINT = ""; // App da Web do Apps Script (planilha). Preencher quando houver.
  var CHAVE = "medeiroscabral_atendimento";
  var VALIDADE_MS = 90 * 24 * 60 * 60 * 1000;

  function gerarCodigo() {
    var letras = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    var c = "MC";
    for (var i = 0; i < 4; i++) c += letras.charAt(Math.floor(Math.random() * letras.length));
    return c;
  }

  function ler() {
    try {
      var d = JSON.parse(localStorage.getItem(CHAVE) || "{}");
      if (d.criado && Date.now() - d.criado > VALIDADE_MS) return {};
      return d;
    } catch (e) { return {}; }
  }

  function gravar(d) {
    try { localStorage.setItem(CHAVE, JSON.stringify(d)); } catch (e) { /* navegação privada */ }
  }

  var params = new URLSearchParams(location.search);
  var gclid = params.get("gclid");
  var dados = ler();

  if (gclid && gclid !== dados.gclid) {
    dados = { codigo: gerarCodigo(), gclid: gclid, criado: Date.now(), enviado: false };
  } else if (!dados.codigo) {
    dados = { codigo: gerarCodigo(), gclid: "", criado: Date.now(), enviado: false };
  }
  gravar(dados);

  if (ENDPOINT && dados.gclid && !dados.enviado) {
    try {
      fetch(ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ codigo: dados.codigo, gclid: dados.gclid, pagina: location.pathname })
      });
      dados.enviado = true;
      gravar(dados);
    } catch (e) { /* segue sem registrar */ }
  }

  function pushEvento(nome, extra) {
    window.dataLayer = window.dataLayer || [];
    var d = { event: nome, origem_anuncio: dados.gclid ? "google_ads" : "outra" };
    if (extra) for (var k in extra) if (Object.prototype.hasOwnProperty.call(extra, k)) d[k] = extra[k];
    window.dataLayer.push(d);
  }

  // Formulário "Solicitar orçamento": monta a mensagem, abre o WhatsApp pelo link
  // real #wa-envio e dispara o evento próprio "envio_orcamento" (NÃO o whatsapp_click),
  // para a meta de formulário não se sobrepor à de contato (um clique = uma conversão).
  var form = document.getElementById("form-orcamento");
  var envio = document.getElementById("wa-envio");
  if (form && envio) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var aviso = document.getElementById("form-aviso");
      var nome = form.nome.value.trim().replace(/\s+/g, " ");
      if (nome.length < 2) {
        if (aviso) aviso.textContent = "Informe seu nome para continuar.";
        form.nome.focus();
        return;
      }
      var servico = form.servico ? form.servico.value : "";
      var local = form.local ? form.local.value.trim().replace(/\s+/g, " ") : "";
      var tel = form.telefone ? form.telefone.value.trim().replace(/\s+/g, " ") : "";
      var msg = "Olá! Me chamo " + nome + ". Vim pelo site da Medeiros Cabral e gostaria de solicitar um orçamento";
      if (servico && servico !== "outro") msg += " de " + servico;
      msg += ".";
      if (local) msg += " Local da obra: " + local + ".";
      if (tel) msg += " Meu telefone: " + tel + ".";
      msg += " (cód. " + dados.codigo + ")";
      envio.href = "https://wa.me/" + envio.href.split("wa.me/")[1].split("?")[0] + "?text=" + encodeURIComponent(msg);
      pushEvento("envio_orcamento", { metodo: "formulario", servico: servico, local: local ? "sim" : "nao", telefone: tel ? "sim" : "nao", pagina: location.pathname, codigo: dados.codigo });
      if (aviso) aviso.textContent = "Abrindo o WhatsApp…";
      envio.click();
    });
  }

  var links = document.querySelectorAll("a[data-wa], a[href^=\"https://wa.me/\"]");
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    if (a.id === "wa-envio") continue; // link do formulário: já tratado acima
    try {
      var url = new URL(a.href);
      var texto = url.searchParams.get("text") || "";
      a.href = url.origin + url.pathname + "?text=" +
        encodeURIComponent(texto + " (cód. " + dados.codigo + ")");
    } catch (e) { /* mantém o link original */ }

    a.addEventListener("click", function (ev) {
      pushEvento("whatsapp_click", {
        metodo: "botao",
        servico: ev.currentTarget.getAttribute("data-servico") || ""
      });
    });
  }
})();
