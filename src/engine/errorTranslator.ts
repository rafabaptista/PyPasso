import type { FriendlyError, LiveDiagnostic } from '../types/curriculum';

/**
 * Analisa o código em tempo real (enquanto a pessoa digita) para detectar
 * erros comuns de quem está programando pela primeira vez, sem precisar
 * esperar pela execução.
 */
export function analyzeCodeRealtime(code: string): LiveDiagnostic[] {
  const diagnostics: LiveDiagnostic[] = [];
  const lines = code.split('\n');

  for (let idx = 0; idx < lines.length; idx++) {
    const rawLine = lines[idx];
    const lineNum = idx + 1;
    const trimmed = rawLine.trim();

    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    // 1. Verificar aspas não fechadas na mesma linha (ignorando triplas e comentários)
    const withoutComment = stripInlineComment(rawLine);
    if (!withoutComment.includes('"""') && !withoutComment.includes("'''")) {
      const unclosedQuote = findUnclosedQuote(withoutComment);
      if (unclosedQuote) {
        diagnostics.push({
          severity: 'warning',
          lineNumber: lineNum,
          message: `Linha ${lineNum}: parece que faltou fechar as aspas (${unclosedQuote}). Todo texto precisa abrir e fechar com o mesmo tipo de aspas.`,
        });
        continue;
      }
    }

    // 2. Verificar "print" sem parênteses (ex: print "oi")
    if (/^print\s+["']/.test(trimmed)) {
      diagnostics.push({
        severity: 'warning',
        lineNumber: lineNum,
        message: `Linha ${lineNum}: no Python, o comando print precisa de parênteses. Exemplo: print("Olá")`,
      });
    }

    // 3. Verificar comandos de bloco sem ":" no final (if, elif, else, for, while, def, class, try, except)
    const blockStartMatch = withoutComment.trim().match(
      /^(if|elif|else|for|while|def|class|try|except|finally)\b(.*)$/
    );
    if (blockStartMatch) {
      const cleaned = withoutComment.trim();
      const keyword = blockStartMatch[1];
      if (!cleaned.endsWith(':') && !cleaned.endsWith('\\') && !cleaned.endsWith(',')) {
        // Evitar falsos positivos em compreensões inline ou chamadas incompletas de uma única palavra
        if (cleaned.length > keyword.length || keyword === 'else' || keyword === 'try') {
          diagnostics.push({
            severity: 'warning',
            lineNumber: lineNum,
            message: `Linha ${lineNum}: toda linha que começa com "${keyword}" precisa terminar com dois-pontos (:) no final.`,
          });
        }
      }
    }

    // 4. Verificar uso de "=" simples dentro de if/elif/while (em vez de "==")
    const condMatch = withoutComment.trim().match(/^(if|elif|while)\s+(.+):?$/);
    if (condMatch) {
      const conditionPart = condMatch[2].replace(/["'][^"']*["']/g, '');
      // Procura '=' que não seja ==, !=, <=, >=, :=
      if (/(?<![=!<>:])=(?!=)/.test(conditionPart)) {
        diagnostics.push({
          severity: 'warning',
          lineNumber: lineNum,
          message: `Linha ${lineNum}: para comparar se dois valores são iguais, use dois sinais de igual (==). Um único "=" serve para guardar valores em variáveis.`,
        });
      }
    }

    // 5. Verificar letras maiúsculas em palavras reservadas comuns
    const capitalKeyword = trimmed.match(/^(Print|If|Else|Elif|For|While|Def|Return|Class|True|False)\b/);
    if (capitalKeyword && capitalKeyword[1] !== 'True' && capitalKeyword[1] !== 'False') {
      const kw = capitalKeyword[1];
      diagnostics.push({
        severity: 'warning',
        lineNumber: lineNum,
        message: `Linha ${lineNum}: o Python diferencia maiúsculas de minúsculas. Escreva "${kw.toLowerCase()}" tudo em minúsculas.`,
      });
    }

    // 6. Verificar true/false minúsculos
    if (/\b(true|false)\b/.test(withoutComment.replace(/["'][^"']*["']/g, ''))) {
      diagnostics.push({
        severity: 'tip',
        lineNumber: lineNum,
        message: `Linha ${lineNum}: em Python, verdadeiro e falso começam com letra maiúscula: True e False.`,
      });
    }

    // 7. Parênteses desbalanceados na linha simples
    const noStrings = removeStrings(withoutComment);
    const openParens = (noStrings.match(/\(/g) || []).length;
    const closeParens = (noStrings.match(/\)/g) || []).length;
    if (openParens > closeParens && !withoutComment.trim().endsWith(',') && !withoutComment.trim().endsWith('(')) {
      diagnostics.push({
        severity: 'warning',
        lineNumber: lineNum,
        message: `Linha ${lineNum}: você abriu um parêntese "(" mas faltou fechar ")".`,
      });
    } else if (closeParens > openParens) {
      diagnostics.push({
        severity: 'warning',
        lineNumber: lineNum,
        message: `Linha ${lineNum}: há um parêntese ")" fechando a mais nesta linha.`,
      });
    }
  }

  return diagnostics.slice(0, 3);
}

export interface SyntaxTip {
  id: string;
  lineNumber: number;
  title: string;
  explanation: string;
  exampleWrong: string;
  exampleRight: string;
}

/**
 * Detecta erros comuns de sintaxe no código Python do aluno iniciante
 * e gera dicas amigáveis e explicativas em português com exemplos práticos.
 */
export function detectCommonSyntaxTips(code: string): SyntaxTip[] {
  const tips: SyntaxTip[] = [];
  const seenKeys = new Set<string>();
  const lines = code.split('\n');

  const pushTip = (tip: SyntaxTip) => {
    const key = `${tip.id}-${tip.lineNumber}`;
    if (seenKeys.has(key)) return;
    seenKeys.add(key);
    tips.push(tip);
  };

  for (let idx = 0; idx < lines.length; idx++) {
    const rawLine = lines[idx];
    const lineNum = idx + 1;
    const trimmed = rawLine.trim();

    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    const withoutComment = stripInlineComment(rawLine);
    const cleaned = withoutComment.trim();
    if (!cleaned) continue;

    // 1. Aspas não fechadas
    if (!withoutComment.includes('"""') && !withoutComment.includes("'''")) {
      const unclosedQuote = findUnclosedQuote(withoutComment);
      if (unclosedQuote) {
        pushTip({
          id: 'unclosed-quote',
          lineNumber: lineNum,
          title: 'Faltou fechar as aspas do texto',
          explanation: `Na linha ${lineNum}, você abriu um texto com ${unclosedQuote}, mas esqueceu de fechar no final. O Python precisa das duas pontas fechadas para saber onde o texto termina.`,
          exampleWrong: `print(${unclosedQuote}Olá, mundo!)`,
          exampleRight: `print(${unclosedQuote}Olá, mundo!${unclosedQuote})`,
        });
        continue;
      }
    }

    const noStrings = removeStrings(withoutComment);
    const noStringsTrimmed = noStrings.trim();

    // 2. print sem parênteses
    if (/^print\s+["'a-zA-Z0-9_]/.test(cleaned) && !/^print\s*\(/.test(cleaned)) {
      pushTip({
        id: 'print-no-parens',
        lineNumber: lineNum,
        title: 'O comando print precisa de parênteses',
        explanation: `Na linha ${lineNum}, faltaram os parênteses envolvendo o que você quer mostrar. Em Python, print é uma função e sempre usa ( ).`,
        exampleWrong: 'print "Olá, Python!"',
        exampleRight: 'print("Olá, Python!")',
      });
    }

    // 3. Faltou ":" no final de bloco (if, elif, else, for, while, def, class, try, except, finally)
    const blockMatch = cleaned.match(
      /^(if|elif|else|for|while|def|class|try|except|finally)\b(.*)$/
    );
    if (blockMatch) {
      const kw = blockMatch[1];
      if (!cleaned.endsWith(':') && !cleaned.endsWith('\\') && !cleaned.endsWith(',')) {
        if (cleaned.length > kw.length || kw === 'else' || kw === 'try' || kw === 'finally') {
          pushTip({
            id: 'missing-colon',
            lineNumber: lineNum,
            title: `Faltaram os dois-pontos (:) no final do "${kw}"`,
            explanation: `Na linha ${lineNum}, toda instrução que abre um bloco (como ${kw}) precisa terminar com dois-pontos (:) para avisar ao Python que as próximas linhas recuadas pertencem a ela.`,
            exampleWrong: kw === 'else' ? 'else' : `${kw} condicao`,
            exampleRight: kw === 'else' ? 'else:' : `${kw} condicao:`,
          });
        }
      }
    }

    // 4. Uso de "=" em vez de "==" dentro de if / elif / while
    const condMatch = cleaned.match(/^(if|elif|while)\s+(.+?):?$/);
    if (condMatch) {
      const condNoStrings = removeStrings(condMatch[2]);
      if (/(?<![=!<>:])=(?!=)/.test(condNoStrings)) {
        pushTip({
          id: 'single-equals-condition',
          lineNumber: lineNum,
          title: 'Use "==" para comparar (e não "=")',
          explanation: `Na linha ${lineNum}, dentro de "${condMatch[1]}" usamos dois sinais de igual (==) para perguntar se dois valores são iguais. Um único "=" serve apenas para guardar um valor em uma variável.`,
          exampleWrong: 'if idade = 18:',
          exampleRight: 'if idade == 18:',
        });
      }
    }

    // 5. Falta de indentação na linha logo após um bloco terminado em ":"
    if (cleaned.endsWith(':') && blockMatch) {
      const parentIndent = rawLine.match(/^(\s*)/)?.[1].length ?? 0;
      for (let nextIdx = idx + 1; nextIdx < lines.length; nextIdx++) {
        const nextRaw = lines[nextIdx];
        const nextTrimmed = nextRaw.trim();
        if (!nextTrimmed) break; // Linha em branco: aluno pode ainda estar preenchendo o bloco
        if (nextTrimmed.startsWith('#')) continue;
        const nextIndent = nextRaw.match(/^(\s*)/)?.[1].length ?? 0;
        if (nextIndent <= parentIndent) {
          pushTip({
            id: 'missing-indent',
            lineNumber: nextIdx + 1,
            title: 'Faltou recuar (indentar) a linha dentro do bloco',
            explanation: `A linha ${lineNum} terminou com ":", então a linha ${nextIdx + 1} precisa começar com 4 espaços à direita (aperte a tecla Tab) para o Python saber que ela está dentro do bloco.`,
            exampleWrong: 'if nota >= 7:\nprint("Aprovado")',
            exampleRight: 'if nota >= 7:\n    print("Aprovado")',
          });
        }
        break;
      }
    }

    // 6. Palavra reservada com inicial maiúscula (Print, If, For, Def...)
    const capMatch = cleaned.match(/^(Print|If|Else|Elif|For|While|Def|Return|Class|Try|Except)\b/);
    if (capMatch) {
      const wrongKw = capMatch[1];
      pushTip({
        id: 'capital-keyword',
        lineNumber: lineNum,
        title: `Escreva "${wrongKw.toLowerCase()}" com letras minúsculas`,
        explanation: `Na linha ${lineNum}, o Python diferencia maiúsculas de minúsculas e não reconhece "${wrongKw}". Comandos da linguagem são escritos em minúsculas.`,
        exampleWrong: `${wrongKw}(...)`,
        exampleRight: `${wrongKw.toLowerCase()}(...)`,
      });
    }

    // 7. true / false / none minúsculos
    const lowerBoolMatch = noStringsTrimmed.match(/\b(true|false|none)\b/);
    if (lowerBoolMatch) {
      const wrongVal = lowerBoolMatch[1];
      const rightVal = wrongVal.charAt(0).toUpperCase() + wrongVal.slice(1);
      pushTip({
        id: 'lowercase-bool',
        lineNumber: lineNum,
        title: `Em Python, "${rightVal}" começa com letra maiúscula`,
        explanation: `Na linha ${lineNum}, você escreveu "${wrongVal}" em minúsculas. Os valores especiais True, False e None sempre começam com inicial maiúscula.`,
        exampleWrong: `ativo = ${wrongVal}`,
        exampleRight: `ativo = ${rightVal}`,
      });
    }

    // 8. Vírgula no lugar de ponto em número decimal (ex: preco = 4,50)
    if (/^[a-zA-Z_À-ÿ][a-zA-Z0-9_À-ÿ]*\s*=\s*\d+,\d+\s*$/.test(noStringsTrimmed)) {
      pushTip({
        id: 'comma-decimal',
        lineNumber: lineNum,
        title: 'Use ponto (.) em vez de vírgula (,) para decimais',
        explanation: `Na linha ${lineNum}, parece um número quebrado escrito com vírgula. No Brasil usamos vírgula para centavos, mas em Python números decimais sempre usam ponto.`,
        exampleWrong: 'preco = 4,50',
        exampleRight: 'preco = 4.50',
      });
    }

    // 9. Variável começando com número (ex: 1nome = "Ana")
    const badVarStart = noStringsTrimmed.match(/^(\d+[a-zA-Z_À-ÿ][a-zA-Z0-9_À-ÿ]*)\s*=/);
    if (badVarStart) {
      pushTip({
        id: 'var-starts-number',
        lineNumber: lineNum,
        title: 'Nome de variável não pode começar com número',
        explanation: `Na linha ${lineNum}, "${badVarStart[1]}" começa com um dígito. Nomes de variáveis devem começar com uma letra ou underline (_), podendo ter números depois.`,
        exampleWrong: `${badVarStart[1]} = "valor"`,
        exampleRight: `item_${badVarStart[1]} = "valor"`,
      });
    }

    // 10. Espaço no nome da variável antes do "=" (ex: meu nome = "Ana")
    const spaceVarMatch = noStringsTrimmed.match(/^([a-zA-Z_À-ÿ]+)\s+([a-zA-Z_À-ÿ]+)\s*=(?!=)/);
    const reservedBeforeAssign = new Set(['return', 'yield', 'raise', 'del', 'global', 'nonlocal', 'assert', 'from', 'import']);
    if (spaceVarMatch && !reservedBeforeAssign.has(spaceVarMatch[1])) {
      pushTip({
        id: 'var-with-space',
        lineNumber: lineNum,
        title: 'Nomes de variáveis não podem ter espaços',
        explanation: `Na linha ${lineNum}, parece que você colocou um espaço entre "${spaceVarMatch[1]}" e "${spaceVarMatch[2]}". Para juntar palavras em uma variável, use o sinal underline (_).`,
        exampleWrong: `${spaceVarMatch[1]} ${spaceVarMatch[2]} = "Ana"`,
        exampleRight: `${spaceVarMatch[1]}_${spaceVarMatch[2]} = "Ana"`,
      });
    }

    // 11. Atribuição sem valor depois do "=" (ex: cidade =)
    const emptyAssignMatch = noStringsTrimmed.match(/^([a-zA-Z_À-ÿ][a-zA-Z0-9_À-ÿ]*)\s*=\s*$/);
    if (emptyAssignMatch) {
      pushTip({
        id: 'empty-assignment',
        lineNumber: lineNum,
        title: `Faltou colocar um valor depois de "${emptyAssignMatch[1]} ="`,
        explanation: `Na linha ${lineNum}, a variável "${emptyAssignMatch[1]}" está pronta, mas ainda não recebeu nenhum valor à direita do sinal "=".`,
        exampleWrong: `${emptyAssignMatch[1]} =`,
        exampleRight: `${emptyAssignMatch[1]} = "seu valor aqui"`,
      });
    }

    // 12. Parênteses, colchetes ou chaves desbalanceados na linha
    const openParens = (noStrings.match(/\(/g) || []).length;
    const closeParens = (noStrings.match(/\)/g) || []).length;
    if (openParens > closeParens && !cleaned.endsWith(',') && !cleaned.endsWith('(')) {
      pushTip({
        id: 'unclosed-paren',
        lineNumber: lineNum,
        title: 'Parêntese aberto "(" sem fechar ")"',
        explanation: `Na linha ${lineNum}, você abriu um parêntese mas faltou fechar. Toda abertura "(" precisa de um fechamento ")" correspondente.`,
        exampleWrong: 'print("Olá"',
        exampleRight: 'print("Olá")',
      });
    } else if (closeParens > openParens) {
      pushTip({
        id: 'extra-paren',
        lineNumber: lineNum,
        title: 'Parêntese ")" sobrando na linha',
        explanation: `Na linha ${lineNum}, há um parêntese de fechamento ")" a mais do que o número de aberturas "(".`,
        exampleWrong: 'print("Olá"))',
        exampleRight: 'print("Olá")',
      });
    }

    const openBrackets = (noStrings.match(/\[/g) || []).length;
    const closeBrackets = (noStrings.match(/\]/g) || []).length;
    if (openBrackets > closeBrackets && !cleaned.endsWith(',') && !cleaned.endsWith('[')) {
      pushTip({
        id: 'unclosed-bracket',
        lineNumber: lineNum,
        title: 'Colchete aberto "[" sem fechar "]"',
        explanation: `Na linha ${lineNum}, você abriu um colchete (usado em listas ou índices) mas faltou fechar com "]".`,
        exampleWrong: 'frutas = ["maçã", "uva"',
        exampleRight: 'frutas = ["maçã", "uva"]',
      });
    } else if (closeBrackets > openBrackets) {
      pushTip({
        id: 'extra-bracket',
        lineNumber: lineNum,
        title: 'Colchete "]" sobrando na linha',
        explanation: `Na linha ${lineNum}, existe um colchete de fechamento "]" extra sem abertura correspondente.`,
        exampleWrong: 'print(frutas[0]])',
        exampleRight: 'print(frutas[0])',
      });
    }
  }

  return tips.slice(0, 3);
}

function stripInlineComment(line: string): string {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    const prev = i > 0 ? line[i - 1] : '';
    if (ch === "'" && !inDouble && prev !== '\\') inSingle = !inSingle;
    else if (ch === '"' && !inSingle && prev !== '\\') inDouble = !inDouble;
    else if (ch === '#' && !inSingle && !inDouble) {
      return line.slice(0, i);
    }
  }
  return line;
}

function findUnclosedQuote(line: string): string | null {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    const prev = i > 0 ? line[i - 1] : '';
    if (ch === "'" && !inDouble && prev !== '\\') inSingle = !inSingle;
    else if (ch === '"' && !inSingle && prev !== '\\') inDouble = !inDouble;
  }
  if (inDouble) return '"';
  if (inSingle) return "'";
  return null;
}

function removeStrings(line: string): string {
  return line.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""');
}

/**
 * Converte erros técnicos do Python (em inglês) para explicações
 * acolhedoras e claras em português para iniciantes absolutos.
 */
export function translatePythonError(
  errorType: string,
  errorMessage: string,
  lineNumber: number | null
): FriendlyError {
  const cleanMsg = (errorMessage || '').trim();
  const linePrefix = lineNumber ? `Na linha ${lineNumber}` : 'No seu código';

  switch (errorType) {
    case 'SyntaxError': {
      if (/unterminated string|EOL while scanning/i.test(cleanMsg)) {
        return {
          errorType,
          title: 'Texto sem aspas fechadas',
          explanation: `${linePrefix}, você começou a escrever um texto abrindo aspas, mas esqueceu de fechar no final.`,
          howToFix: 'Verifique se o texto começa e termina com o mesmo símbolo: "assim" ou \'assim\'.',
          lineNumber,
          rawMessage: `${errorType}: ${cleanMsg}`,
        };
      }
      if (/expected ':'/i.test(cleanMsg)) {
        return {
          errorType,
          title: 'Faltaram os dois-pontos (:)',
          explanation: `${linePrefix}, o Python esperava dois-pontos (:) no final da instrução para saber que um bloco vai começar.`,
          howToFix: 'Coloque ":" logo no final da linha do if, elif, else, for, while, def ou class.',
          lineNumber,
          rawMessage: `${errorType}: ${cleanMsg}`,
        };
      }
      if (/Missing parentheses in call to 'print'/i.test(cleanMsg)) {
        return {
          errorType,
          title: 'Faltaram parênteses no print',
          explanation: `${linePrefix}, o comando print precisa envolver o que você quer mostrar dentro de parênteses.`,
          howToFix: 'Escreva assim: print("sua mensagem aqui").',
          lineNumber,
          rawMessage: `${errorType}: ${cleanMsg}`,
        };
      }
      if (/was never closed/i.test(cleanMsg)) {
        return {
          errorType,
          title: 'Parêntese, colchete ou chave aberto',
          explanation: `${linePrefix}, algo foi aberto — como (, [ ou { — e ficou sem o par de fechamento.`,
          howToFix: 'Confira cada abertura (, [ ou { e garanta que existe um fechamento correspondente.',
          lineNumber,
          rawMessage: `${errorType}: ${cleanMsg}`,
        };
      }
      return {
        errorType,
        title: 'Erro de escrita (Sintaxe)',
        explanation: `${linePrefix}, o Python não conseguiu entender como a frase foi montada. É como um erro de pontuação na língua portuguesa.`,
        howToFix: 'Confira se faltou algum parêntese, vírgula, aspas ou dois-pontos (:) nesta linha ou na linha logo acima.',
        lineNumber,
        rawMessage: `${errorType}: ${cleanMsg}`,
      };
    }

    case 'IndentationError':
    case 'TabError':
      return {
        errorType,
        title: 'Espaçamento (Indentação) incorreto',
        explanation: `${linePrefix}, o recuo de espaços no começo da linha não bate com o que o Python esperava. Em Python, os espaços à esquerda mostram o que está "dentro" de um if, for, while ou def.`,
        howToFix: 'Use sempre 4 espaços (ou aperte a tecla Tab uma vez) nas linhas dentro de blocos, e mantenha as linhas fora do bloco encostadas na margem esquerda.',
        lineNumber,
        rawMessage: `${errorType}: ${cleanMsg}`,
      };

    case 'NameError': {
      const match = cleanMsg.match(/name '([^']+)' is not defined/);
      const missingName = match ? match[1] : 'uma variável ou comando';
      return {
        errorType,
        title: `Nome desconhecido: "${missingName}"`,
        explanation: `${linePrefix}, você tentou usar "${missingName}", mas o Python ainda não conhece esse nome. Isso acontece quando esquecemos de criar a variável antes, digitamos alguma letra diferente (maiúscula/minúscula) ou esquecemos as aspas em um texto.`,
        howToFix: `Se "${missingName}" for um texto comum, coloque entre aspas ("${missingName}"). Se for uma variável, verifique se ela foi criada antes com a grafia idêntica.`,
        lineNumber,
        rawMessage: `${errorType}: ${cleanMsg}`,
      };
    }

    case 'TypeError': {
      if (/can only concatenate str/i.test(cleanMsg) || /unsupported operand type/i.test(cleanMsg)) {
        return {
          errorType,
          title: 'Mistura de tipos incompatíveis',
          explanation: `${linePrefix}, você tentou juntar ou fazer conta entre tipos diferentes — por exemplo, somar um texto ("10") com um número (5).`,
          howToFix: 'Use f-strings para juntar texto e número (ex: f"Idade: {idade}"), ou converta com int() / str() antes de operar.',
          lineNumber,
          rawMessage: `${errorType}: ${cleanMsg}`,
        };
      }
      if (/missing \d+ required positional argument/i.test(cleanMsg)) {
        return {
          errorType,
          title: 'Faltou enviar informação para a função',
          explanation: `${linePrefix}, uma função foi chamada sem todos os ingredientes (parâmetros) que ela precisa para trabalhar.`,
          howToFix: 'Veja quantos parâmetros a função espera dentro dos parênteses e passe todos eles ao chamá-la.',
          lineNumber,
          rawMessage: `${errorType}: ${cleanMsg}`,
        };
      }
      if (/is not callable/i.test(cleanMsg)) {
        return {
          errorType,
          title: 'Tentativa de chamar algo que não é função',
          explanation: `${linePrefix}, você usou parênteses () depois de algo que é apenas um valor (como um número ou texto), e não uma função.`,
          howToFix: 'Verifique se você não criou uma variável com o mesmo nome de uma função (como print ou list) ou se colocou parênteses onde não deveria.',
          lineNumber,
          rawMessage: `${errorType}: ${cleanMsg}`,
        };
      }
      return {
        errorType,
        title: 'Tipo de dado incompatível',
        explanation: `${linePrefix}, você tentou fazer uma operação que não funciona com esse tipo de dado.`,
        howToFix: 'Verifique se os valores usados são realmente números, textos ou listas conforme o esperado.',
        lineNumber,
        rawMessage: `${errorType}: ${cleanMsg}`,
      };
    }

    case 'ZeroDivisionError':
      return {
        errorType,
        title: 'Divisão por zero não é permitida',
        explanation: `${linePrefix}, o programa tentou dividir um número por 0, o que é impossível na matemática.`,
        howToFix: 'Garanta que o divisor não seja zero — ou use um if / bloco try-except para lidar com esse caso com segurança.',
        lineNumber,
        rawMessage: `${errorType}: ${cleanMsg}`,
      };

    case 'IndexError':
      return {
        errorType,
        title: 'Posição fora do tamanho da lista',
        explanation: `${linePrefix}, você tentou acessar uma posição que não existe na lista. Lembre-se: em Python, a contagem começa sempre no zero (0, 1, 2...).`,
        howToFix: 'Se a lista tem 3 itens, as posições válidas são 0, 1 e 2 (ou -1 para o último item).',
        lineNumber,
        rawMessage: `${errorType}: ${cleanMsg}`,
      };

    case 'KeyError': {
      const keyMatch = cleanMsg.match(/^['"]?([^'"]+)['"]?$/);
      const missingKey = keyMatch ? keyMatch[1] : cleanMsg;
      return {
        errorType,
        title: `Chave "${missingKey}" não encontrada no dicionário`,
        explanation: `${linePrefix}, você pediu uma etiqueta (chave) que não existe dentro do dicionário.`,
        howToFix: 'Confira se o nome da chave está escrito exatamente igual (inclusive acentos e maiúsculas), ou use dicionario.get("chave").',
        lineNumber,
        rawMessage: `${errorType}: ${cleanMsg}`,
      };
    }

    case 'ValueError':
      return {
        errorType,
        title: 'Valor inválido para essa operação',
        explanation: `${linePrefix}, o tipo do dado até está certo, mas o conteúdo não serve para o que você pediu (por exemplo, tentar transformar a palavra "abc" em número com int()).`,
        howToFix: 'Confira os valores que estão sendo passados e, se for conversão de texto para número, garanta que o texto só contém dígitos.',
        lineNumber,
        rawMessage: `${errorType}: ${cleanMsg}`,
      };

    case 'AttributeError':
      return {
        errorType,
        title: 'Esse objeto não possui esse comando ou atributo',
        explanation: `${linePrefix}, você tentou usar um método ou atributo (algo depois do ponto ".") que não existe nesse tipo de dado.`,
        howToFix: 'Verifique a grafia do método depois do ponto (ex: .append(), .upper(), .items()) e confirme o tipo da variável.',
        lineNumber,
        rawMessage: `${errorType}: ${cleanMsg}`,
      };

    case 'UnboundLocalError':
      return {
        errorType,
        title: 'Variável usada antes de receber valor dentro da função',
        explanation: `${linePrefix}, o Python encontrou uma variável sendo lida antes de ganhar um valor dentro dessa função.`,
        howToFix: 'Crie e atribua um valor inicial à variável antes de usá-la em cálculos.',
        lineNumber,
        rawMessage: `${errorType}: ${cleanMsg}`,
      };

    case 'RecursionError':
      return {
        errorType,
        title: 'Repetição infinita de função',
        explanation: `${linePrefix}, uma função ficou chamando a si mesma sem parar até estourar o limite de segurança.`,
        howToFix: 'Certifique-se de ter uma condição de parada (caso base) clara para encerrar as chamadas.',
        lineNumber,
        rawMessage: `${errorType}: ${cleanMsg}`,
      };

    case 'InfiniteLoopError':
      return {
        errorType,
        title: 'Loop infinito interrompido por segurança',
        explanation: 'Seu loop while continuou rodando sem nunca ficar falso. Nós pausamos automaticamente para proteger seu navegador.',
        howToFix: 'Dentro do while, lembre-se de alterar a variável de controle (por exemplo, contador += 1) para que a condição eventualmente termine.',
        lineNumber,
        rawMessage: cleanMsg,
      };

    default:
      return {
        errorType: errorType || 'Error',
        title: 'Algo inesperado aconteceu ao executar',
        explanation: `${linePrefix}, o Python encontrou um erro do tipo "${errorType}".`,
        howToFix: 'Releia a linha indicada com calma, confira os nomes das variáveis e tente executar novamente.',
        lineNumber,
        rawMessage: `${errorType}: ${cleanMsg}`,
      };
  }
}
