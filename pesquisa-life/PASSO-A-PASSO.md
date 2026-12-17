# Pesquisa de satisfação (NPS) · EssêncIA Médica

Pesquisa com uma pergunta por tela e as cores da Mentoria LIFE. As respostas vão direto para uma Planilha Google.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `apps-script/Code.gs` | Código que grava as respostas e monta o painel de NPS na planilha |
| `apps-script/Index.html` | A página da pesquisa, com o logo já embutido |
| `src/Index.template.html` | Versão editável da página (sem o logo embutido) |

## Passo a passo (cerca de 10 minutos)

1. **Abra a planilha.** Ela já foi criada no seu Drive com as abas *Painel* e *Respostas*: [Pesquisa de satisfação · EssêncIA Médica](https://docs.google.com/spreadsheets/d/1M9rurMobxMtbjPSUIl17Y10TrUUwQYdKvesnUnHxWRA/edit).
2. **Abra o Apps Script.** No menu da planilha, vá em **Extensões → Apps Script**.
3. **Cole o código.**
   - No arquivo `Código.gs` que já vem aberto, apague tudo e cole o conteúdo de `apps-script/Code.gs`.
   - Clique em **＋ → HTML**, dê o nome **Index** (exatamente assim, sem ".html") e cole o conteúdo de `apps-script/Index.html`.
   - Salve (ícone de disquete).
4. **Crie as abas.** No topo, escolha a função **configurar** e clique em **Executar**.
   - O Google vai pedir autorização: clique em *Revisar permissões*, escolha sua conta, depois *Avançado → Acessar (não seguro)*. O aviso aparece porque o script é seu e não passou por verificação do Google, o que é normal.
   - Surgem duas abas na planilha: **Painel** e **Respostas**.
5. **Publique.** Vá em **Implantar → Nova implantação**. Na engrenagem, escolha **App da Web** e configure:
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
   - Clique em **Implantar** e copie o link que termina em `/exec`. Esse é o link da pesquisa.
6. **Teste.** Abra o link, responda uma vez e confira se a linha apareceu em *Respostas* e se o *Painel* foi atualizado. Depois apague a linha de teste.
7. **Encurte e divulgue.** Crie um link curto (bit.ly ou o seu domínio, por exemplo `essenciamedica.com.br/nps`, com redirecionamento) e envie nos grupos das turmas.

## Como mudar algo depois

- **Nova turma:** aumente o número em `turmas` no `CURSOS` **dos dois arquivos**. Depois rode **configurar** de novo, para o painel ganhar a linha nova.
- **Nova área de curso:** acrescente uma linha em `CURSOS` nos dois arquivos.
- **Publicar a alteração:** vá em **Implantar → Gerenciar implantações → lápis → Versão: Nova versão → Implantar**. O link continua o mesmo.

## Lendo o painel

- **NPS** = % de promotores (notas 9–10) − % de detratores (notas 0–6). Acima de 50 é muito bom; acima de 75, excelente.
- O painel mostra o NPS geral, o de cada área e o de cada turma, além da média de 1 a 5 de cada pilar.
- A coluna **Depoimento** da aba *Respostas* diz quem autorizou o uso da resposta, e com qual nome.

## Observação

O Google mostra uma faixa cinza no topo da página dizendo que ela foi criada por um usuário do Apps Script. Isso é padrão e não pode ser removido no plano gratuito.
