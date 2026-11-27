export interface PythonicTip {
  id: string;
  category: 'PEP 8 · Formatação' | 'PEP 8 · Nomenclatura' | 'Código Pythônico';
  lineNumber: number | null;
  title: string;
  explanation: string;
  before: string;
  after: string;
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

function maskStrings(line: string): string {
  return line.replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, (m) =>
    '"' + ' '.repeat(Math.max(0, m.length - 2)) + '"'
  );
}

/**
 * Analisa o código aprovado do aluno segundo as boas práticas da PEP 8
 * e idiomas "pythônicos", devolvendo sugestões claras e educativas em pt-BR.
 */
export function analyzePythonicStyle(code: string): PythonicTip[] {
  const tips: PythonicTip[] = [];
  const seenIds = new Set<string>();
  const lines = code.split('\n');

  const addTip = (tip: PythonicTip) => {
    if (seenIds.has(tip.id)) return;
    seenIds.add(tip.id);
    tips.push(tip);
  };

  // 1. Oportunidade de List Comprehension (lista vazia + for + .append)
  const listCompPattern =
    /^([ \t]*)([a-zA-Z_]\w*)\s*=\s*\[\s*\]\s*\n(?:[ \t]*#.*\n)*\1for\s+([a-zA-Z_]\w*)\s+in\s+([^\n:]+):\s*\n(?:\1[ \t]+if\s+([^\n:]+):\s*\n)?\1[ \t]+\2\.append\(([^)\n]+)\)/m;
  const listCompMatch = code.match(listCompPattern);
  if (listCompMatch) {
    const [, , listVar, iterVar, iterable, condition, expr] = listCompMatch;
    const matchIndex = listCompMatch.index ?? 0;
    const lineNum = code.slice(0, matchIndex).split('\n').length;
    const compAfter = condition
      ? `${listVar} = [${expr.trim()} for ${iterVar} in ${iterable.trim()} if ${condition.trim()}]`
      : `${listVar} = [${expr.trim()} for ${iterVar} in ${iterable.trim()}]`;

    addTip({
      id: 'list-comprehension',
      category: 'Código Pythônico',
      lineNumber: lineNum,
      title: 'Você pode resumir esse loop com uma List Comprehension',
      explanation:
        'Em Python, quando criamos uma lista vazia apenas para preenchê-la com um "for" e ".append()", podemos escrever tudo em uma única linha super legível (List Comprehension).',
      before: `${listVar} = []\nfor ${iterVar} in ${iterable.trim()}:\n    ${listVar}.append(${expr.trim()})`,
      after: compAfter,
    });
  }

  // 2. Bloco if/else apenas para atribuir ou retornar True / False
  const boolAssignPattern =
    /^([ \t]*)if\s+([^\n:]+):\s*\n\1[ \t]+([a-zA-Z_]\w*)\s*=\s*True\s*\n\1else:\s*\n\1[ \t]+\3\s*=\s*False\b/m;
  const boolAssignMatch = code.match(boolAssignPattern);
  if (boolAssignMatch) {
    const [, , cond, varName] = boolAssignMatch;
    const lineNum = code.slice(0, boolAssignMatch.index ?? 0).split('\n').length;
    addTip({
      id: 'direct-bool-assign',
      category: 'Código Pythônico',
      lineNumber: lineNum,
      title: 'Atribua a condição diretamente à variável booleana',
      explanation:
        'Uma comparação como "altura >= 1.40 and idade >= 10" já produz True ou False sozinha! Em código pythônico, você pode guardar esse resultado direto sem precisar de 4 linhas de if/else.',
      before: `if ${cond.trim()}:\n    ${varName} = True\nelse:\n    ${varName} = False`,
      after: `${varName} = ${cond.trim()}`,
    });
  }

  const boolReturnPattern =
    /^([ \t]*)if\s+([^\n:]+):\s*\n\1[ \t]+return\s+True\s*\n\1else:\s*\n\1[ \t]+return\s+False\b/m;
  const boolReturnMatch = code.match(boolReturnPattern);
  if (boolReturnMatch) {
    const [, , cond] = boolReturnMatch;
    const lineNum = code.slice(0, boolReturnMatch.index ?? 0).split('\n').length;
    addTip({
      id: 'direct-bool-return',
      category: 'Código Pythônico',
      lineNumber: lineNum,
      title: 'Retorne a comparação diretamente',
      explanation:
        'Como a expressão do "if" já resulta em True ou False, retornar a condição diretamente deixa a função mais curta e fácil de ler.',
      before: `if ${cond.trim()}:\n    return True\nelse:\n    return False`,
      after: `return ${cond.trim()}`,
    });
  }

  // Análise linha a linha (PEP 8 e expressões idiomáticas)
  for (let idx = 0; idx < lines.length; idx++) {
    const rawLine = lines[idx];
    const lineNum = idx + 1;
    const trimmed = rawLine.trim();

    if (!trimmed || trimmed.startsWith('#')) continue;

    const withoutComment = stripInlineComment(rawLine);
    const masked = maskStrings(withoutComment);
    const maskedTrimmed = masked.trim();
    const cleaned = withoutComment.trim();

    // 3. Atalho de acumulador: x = x + y -> x += y
    const accumMatch = cleaned.match(
      /^([a-zA-Z_]\w*)\s*=\s*\1\s*([+\-*])\s*([^#\n]+)$/
    );
    if (accumMatch) {
      const [, varName, op, rhs] = accumMatch;
      addTip({
        id: 'augmented-assign',
        category: 'Código Pythônico',
        lineNumber: lineNum,
        title: `Use o operador abreviado "${op}=" para atualizar "${varName}"`,
        explanation: `Na linha ${lineNum}, em vez de repetir o nome "${varName}" dos dois lados do "=", o Python oferece o atalho "${op}=", que é mais limpo e evita digitação repetida.`,
        before: `${varName} = ${varName} ${op} ${rhs.trim()}`,
        after: `${varName} ${op}= ${rhs.trim()}`,
      });
    }

    // 4. Comparação explícita com True / False (PEP 8)
    const eqBoolMatch = maskedTrimmed.match(/\b([a-zA-Z_]\w*)\s*==\s*(True|False)\b/);
    if (eqBoolMatch) {
      const [, varName, boolVal] = eqBoolMatch;
      addTip({
        id: 'bool-comparison',
        category: 'PEP 8 · Formatação',
        lineNumber: lineNum,
        title: `Evite comparar diretamente com "== ${boolVal}"`,
        explanation: `A PEP 8 recomenda testar valores booleanos diretamente: "${varName}" já é verdadeiro ou falso por si só.`,
        before: `if ${varName} == ${boolVal}:`,
        after: boolVal === 'True' ? `if ${varName}:` : `if not ${varName}:`,
      });
    }

    // 5. len(colecao) == 0 -> not colecao (PEP 8: truthiness de sequências)
    const emptyLenMatch = maskedTrimmed.match(/\blen\(\s*([a-zA-Z_]\w*)\s*\)\s*==\s*0\b/);
    if (emptyLenMatch) {
      const seqName = emptyLenMatch[1];
      addTip({
        id: 'truthy-empty-check',
        category: 'Código Pythônico',
        lineNumber: lineNum,
        title: `Verifique sequências vazias com "if not ${seqName}:"`,
        explanation:
          'Pela PEP 8, listas, tuplas e textos vazios já são considerados falsos em Python. Usar "if not ..." é mais natural e idiomático do que comparar len(...) == 0.',
        before: `if len(${seqName}) == 0:`,
        after: `if not ${seqName}:`,
      });
    }

    // 6. Espaço após vírgula (PEP 8 E231)
    if (/,[^\s\n)\]}]/.test(maskedTrimmed)) {
      addTip({
        id: 'space-after-comma',
        category: 'PEP 8 · Formatação',
        lineNumber: lineNum,
        title: 'Coloque um espaço depois da vírgula',
        explanation: `Na linha ${lineNum}, há uma vírgula colada no item seguinte. Assim como na escrita em português, a PEP 8 pede um espaço após cada vírgula para facilitar a leitura.`,
        before: 'frutas = ["maçã","banana","uva"]',
        after: 'frutas = ["maçã", "banana", "uva"]',
      });
    }

    // 7. Espaços ao redor de operadores de atribuição/comparação fora de parênteses (PEP 8 E225)
    const outsideParens = stripParenContents(maskedTrimmed);
    if (
      /^[a-zA-Z_]\w*=(?!=)[^\s]/.test(outsideParens) ||
      /[^\s]=(?!=)[a-zA-Z0-9_"']/.test(outsideParens)
    ) {
      // Evitar falsos positivos com +=, -=, *=, /=, ==, !=, <=, >=
      if (!/[+\-*/!<>]=/.test(outsideParens) && !/==/.test(outsideParens)) {
        addTip({
          id: 'spaces-around-assign',
          category: 'PEP 8 · Formatação',
          lineNumber: lineNum,
          title: 'Deixe um espaço antes e depois do sinal "="',
          explanation: `Na linha ${lineNum}, dar um espaço ao redor do sinal de atribuição "=" deixa o código mais arejado e segue o padrão oficial da PEP 8.`,
          before: 'idade=20',
          after: 'idade = 20',
        });
      }
    }

    // 8. Nomes de variáveis ou funções em camelCase em vez de snake_case (PEP 8)
    const camelVarMatch = maskedTrimmed.match(/^(?:def\s+)?([a-z]+[A-Z][a-zA-Z0-9]*)\s*(?:=|\()/);
    if (camelVarMatch) {
      const camelName = camelVarMatch[1];
      const snakeName = camelName.replace(/([a-z])([A-Z])/g, '$1_$2').toLowerCase();
      addTip({
        id: 'snake-case-naming',
        category: 'PEP 8 · Nomenclatura',
        lineNumber: lineNum,
        title: `Use snake_case ("${snakeName}") em vez de "${camelName}"`,
        explanation:
          'Na comunidade Python (PEP 8), variáveis e funções usam letras minúsculas separadas por underline (_), estilo chamado snake_case.',
        before: `${camelName} = 10`,
        after: `${snakeName} = 10`,
      });
    }

    // 9. Ponto e vírgula no final da linha
    if (/;\s*$/.test(maskedTrimmed)) {
      addTip({
        id: 'trailing-semicolon',
        category: 'PEP 8 · Formatação',
        lineNumber: lineNum,
        title: 'Em Python não é preciso usar ponto e vírgula (;)',
        explanation: `Na linha ${lineNum}, o ";" no final é desnecessário. O Python já entende que o comando acabou quando você pula para a próxima linha.`,
        before: 'print("Olá!");',
        after: 'print("Olá!")',
      });
    }

    // 10. Indentação não múltipla de 4 espaços (PEP 8)
    const leadingSpaces = rawLine.match(/^( +)/)?.[1].length ?? 0;
    if (leadingSpaces > 0 && leadingSpaces % 4 !== 0) {
      addTip({
        id: 'four-space-indent',
        category: 'PEP 8 · Formatação',
        lineNumber: lineNum,
        title: 'Prefira sempre múltiplos de 4 espaços na indentação',
        explanation: `A linha ${lineNum} está recuada com ${leadingSpaces} espaço(s). A PEP 8 padroniza exatamente 4 espaços por nível para manter todo código Python consistente.`,
        before: 'if idade >= 18:\n  print("Maior")',
        after: 'if idade >= 18:\n    print("Maior")',
      });
    }

    // 11. Concatenação de strings com + e str(...) em vez de f-string
    if (/\+\s*str\(/.test(cleaned) || /str\([^)]+\)\s*\+/.test(cleaned)) {
      addTip({
        id: 'prefer-fstring',
        category: 'Código Pythônico',
        lineNumber: lineNum,
        title: 'Prefira f-strings em vez de juntar texto com "+" e str()',
        explanation: `Na linha ${lineNum}, trocar "+" e str() por uma f-string (f"...") deixa a frase muito mais curta, limpa e fácil de ler.`,
        before: '"Idade: " + str(idade)',
        after: 'f"Idade: {idade}"',
      });
    }

    // 12. Linha com mais de 79 caracteres (PEP 8 E501)
    if (rawLine.length > 79) {
      addTip({
        id: 'line-length-pep8',
        category: 'PEP 8 · Formatação',
        lineNumber: lineNum,
        title: `Linha ${lineNum} ultrapassou 79 caracteres`,
        explanation:
          'A PEP 8 sugere manter as linhas até 79 caracteres para que o código seja lido confortavelmente sem barra de rolagem horizontal.',
        before: 'mensagem = "Uma frase muito longa escrita em uma única linha..."',
        after: 'mensagem = (\n    "Uma frase longa dividida "\n    "com clareza em duas linhas."\n)',
      });
    }
  }

  return tips.slice(0, 3);
}

/**
 * Remove conteúdo dentro de parênteses para evitar acusar
 * argumentos nomeados (ex: def f(a=0)) como erro de espaço ao redor de '='.
 */
function stripParenContents(line: string): string {
  let depth = 0;
  let out = '';
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '(') {
      depth++;
      out += ch;
    } else if (ch === ')') {
      depth = Math.max(0, depth - 1);
      out += ch;
    } else if (depth === 0) {
      out += ch;
    }
  }
  return out;
}
