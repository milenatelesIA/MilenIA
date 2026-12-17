/**
 * Pesquisa de satisfação (NPS) — EssêncIA Médica
 * Cole este arquivo em Extensões > Apps Script da sua planilha.
 * 1) Rode a função "configurar" uma vez (cria as abas Respostas e Painel).
 * 2) Implantar > Nova implantação > App da Web > Executar como: eu; Quem pode acessar: Qualquer pessoa.
 */

// Ajuste aqui as áreas e o número de turmas de cada uma.
// Precisa ser igual ao CURSOS do arquivo Index.html.
const CURSOS = [
  { area: 'Inteligência Artificial', turmas: 4 },
  { area: 'Organização pessoal e gestão do tempo', turmas: 10 }
];

const COLUNAS = [
  'Data', 'Área', 'Turma', 'Nome', 'Nota (0-10)', 'Categoria', 'Por quê',
  'Conteúdo', 'Encontros ao vivo', 'Comunidade', 'Materiais e ferramentas',
  'O que ainda aplica', 'Maior transformação', 'O que melhorar',
  'Depoimento', 'Interesses futuros'
];

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Pesquisa de satisfação · EssêncIA Médica')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function salvarResposta(r) {
  const aba = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Respostas');
  if (!aba) throw new Error('Rode a função configurar antes de publicar.');
  const nota = Number(r.nota);
  const cat = nota >= 9 ? 'Promotor' : nota >= 7 ? 'Neutro' : 'Detrator';
  const t = v => String(v == null ? '' : v).slice(0, 3000).replace(/^[=+\-@]/, "'$&");
  aba.appendRow([
    new Date(), t(r.area), t(r.turma), t(r.nome), nota, cat, t(r.porque),
    r.pilares.conteudo || '', r.pilares.encontros || '', r.pilares.comunidade || '', r.pilares.materiais || '',
    t(r.aplica), t(r.transformacao), t(r.melhorar), t(r.depoimento), t((r.interesses || []).join(', '))
  ]);
  return 'ok';
}

function configurar() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let resp = ss.getSheetByName('Respostas') || ss.insertSheet('Respostas');
  if (resp.getLastRow() === 0) resp.appendRow(COLUNAS);
  resp.getRange(1, 1, 1, COLUNAS.length).setFontWeight('bold').setBackground('#0F2B4C').setFontColor('#FFFFFF');
  resp.setFrozenRows(1);

  let p = ss.getSheetByName('Painel') || ss.insertSheet('Painel', 0);
  p.clear();
  const nps = (filtro) =>
    `=IFERROR(ROUND((COUNTIFS(Respostas!E:E,">=9"${filtro})-COUNTIFS(Respostas!E:E,"<=6"${filtro}))/COUNTIFS(Respostas!E:E,">=0"${filtro})*100,0),"—")`;
  const n = (filtro) => `=COUNTIFS(Respostas!E:E,">=0"${filtro})`;
  const media = (col, filtro) => `=IFERROR(ROUND(AVERAGEIFS(Respostas!${col}:${col},Respostas!E:E,">=0"${filtro}),1),"—")`;

  const linhas = [['Painel NPS · EssêncIA Médica', '', '', '', '', '', ''],
                  ['Grupo', 'NPS', 'Respostas', 'Conteúdo', 'Encontros', 'Comunidade', 'Materiais']];
  const linha = (nome, f) => [nome, nps(f), n(f), media('H', f), media('I', f), media('J', f), media('K', f)];
  linhas.push(linha('Geral', ''));
  CURSOS.forEach(c => {
    const fa = `,Respostas!B:B,"${c.area}"`;
    linhas.push(linha(c.area, fa));
    for (let i = 1; i <= c.turmas; i++) linhas.push(linha('   Turma ' + i, fa + `,Respostas!C:C,"Turma ${i}"`));
  });
  p.getRange(1, 1, linhas.length, 7).setValues(linhas);
  p.getRange('A1').setFontSize(16).setFontWeight('bold').setFontColor('#0F2B4C');
  p.getRange(2, 1, 1, 7).setFontWeight('bold').setBackground('#0F2B4C').setFontColor('#FFFFFF');
  p.getRange(3, 1, 1, 7).setFontWeight('bold').setBackground('#F0F7FC');
  p.setColumnWidth(1, 300);
  p.getRange(4, 1, linhas.length - 3, 1).setFontColor('#1E5A96');
  p.getRange('A' + (linhas.length + 2)).setValue('NPS = % promotores (9–10) − % detratores (0–6). Acima de 50 é muito bom; acima de 75, excelente.').setFontColor('#5B6B7F');
  p.setFrozenRows(2);
}
