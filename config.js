/* Configuração do login – Parte Diária 1312.
   google_client_id: o "ID do cliente" (OAuth, tipo Aplicativo da Web) criado no Google Cloud – veja o GUIA, Parte 6.
     Não é senha nem chave secreta: o Google foi feito para esse ID ficar dentro do app.
     Em branco = MODO TESTE (login simulado tocando no nome; não use em obra).
   dominio: só se os e-mails forem de domínio da empresa (ex.: 'passarelli.com.br'). Em branco = qualquer conta Google;
     quem entra é decidido pela autorização do ADMIN no PC ("7 - Autorizar logins").
   contato_admin: aparece para o apontador na tela de pedido de acesso. */
'use strict';
const CONFIG_LOGIN = Object.freeze({
  google_client_id: '',
  dominio: '',
  contato_admin: 'Wellington Soares Santos Filho – Planejamento e Custos',
});
