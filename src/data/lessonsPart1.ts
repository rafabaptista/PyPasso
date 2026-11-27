import type { Lesson } from '../types/curriculum';

export const LESSONS_PART_1: Lesson[] = [
  {
    id: 'aula-01-ola-mundo',
    number: 1,
    levelId: 'primeiros-passos',
    title: 'Conversando com o computador',
    subtitle: 'Seu primeiro comando em Python usando print()',
    durationMinutes: 4,
    conceptSummary:
      'Programar é simplesmente dar instruções escritas para o computador seguir, linha por linha. O primeiro comando que todo programador aprende é o print(), que significa "mostre isso na tela". Tudo o que você colocar entre aspas dentro dos parênteses aparece exatamente como você escreveu.',
    analogyTitle: 'Imagine um recado na geladeira',
    analogyText:
      'Pense no comando print() como colar um bilhete bem visível na porta da geladeira. As aspas (" ") são as bordas do bilhete: elas avisam ao Python onde a sua mensagem começa e onde ela termina.',
    keyRule:
      'Textos comuns sempre ficam entre aspas ("Olá") e o comando print sempre usa parênteses e letras minúsculas.',
    visualizer: 'print-screen',
    exampleTitle: 'Exemplo comentado',
    exampleCode: `print("Olá, mundo!")\nprint("Estou aprendendo Python!")`,
    exampleLines: [
      {
        code: 'print("Olá, mundo!")',
        explanation: 'Pede ao computador para exibir a frase Olá, mundo! na primeira linha da tela.',
      },
      {
        code: 'print("Estou aprendendo Python!")',
        explanation: 'Executa logo depois e mostra uma segunda frase na linha de baixo.',
      },
    ],
    challenge: {
      title: 'Desafio: Diga olá ao Python',
      instruction:
        'Use o comando print() duas vezes: na primeira linha, exiba exatamente a frase Olá, Python! e, na segunda linha, exiba qualquer frase dizendo seu objetivo ou seu nome.',
      expectedSummary: 'Duas linhas exibidas na tela, começando com Olá, Python!',
      starterCode: `# Escreva seu primeiro programa abaixo:\nprint("Olá, Python!")\n`,
      solutionCode: `print("Olá, Python!")\nprint("Quero aprender a programar do zero!")`,
      solutionExplanation:
        'Cada comando print() imprime uma nova linha na tela. A primeira mostra exatamente "Olá, Python!" e a segunda exibe sua mensagem pessoal.',
      hints: [
        'Você já tem o primeiro print("Olá, Python!") pronto. Basta adicionar uma segunda linha com outro print("...").',
        'Lembre-se de colocar a segunda mensagem dentro de parênteses e entre aspas duplas, por exemplo: print("Meu nome é Ana").',
      ],
      liveChecks: [
        {
          id: 'has-print',
          label: 'Usar o comando print()',
          check: (code) => /print\s*\(/.test(code),
        },
        {
          id: 'has-ola-python',
          label: 'Escrever "Olá, Python!"',
          check: (code) => /["']Olá,\s*Python!["']/i.test(code),
        },
        {
          id: 'two-prints',
          label: 'Ter pelo menos dois comandos print()',
          check: (code) => (code.match(/print\s*\(/g) || []).length >= 2,
        },
      ],
      pythonTestScript: String.raw`
lines = [l.strip() for l in __user_stdout__.strip().splitlines() if l.strip()]
__test_results__.append({
    "name": "Exibiu alguma mensagem na tela",
    "passed": len(lines) >= 1,
    "feedback": "Ótimo! O computador mostrou texto na tela." if len(lines) >= 1 else 'Nada apareceu na tela. Use print("...") para escrever.'
})
first_ok = len(lines) >= 1 and lines[0] == "Olá, Python!"
__test_results__.append({
    "name": "Primeira linha é exatamente 'Olá, Python!'",
    "passed": first_ok,
    "feedback": "Perfeito! A primeira frase está idêntica ao pedido." if first_ok else f"A primeira linha foi '{lines[0] if lines else ''}'. Confira letras maiúsculas, vírgula, acento em Olá e exclamação."
})
two_ok = len(lines) >= 2
__test_results__.append({
    "name": "Exibiu uma segunda linha pessoal",
    "passed": two_ok,
    "feedback": "Excelente! Você já sabe exibir múltiplas linhas." if two_ok else 'Adicione um segundo comando print("...") em uma nova linha.'
})
`,
    },
  },
  {
    id: 'aula-02-variaveis',
    number: 2,
    levelId: 'primeiros-passos',
    title: 'Caixinhas com etiqueta (Variáveis)',
    subtitle: 'Guardando informações na memória do programa',
    durationMinutes: 5,
    conceptSummary:
      'Para um programa lembrar do seu nome, da sua idade ou do valor de uma compra, ele usa variáveis. Em Python, você cria uma variável escolhendo um nome simples (sem espaços), colocando o sinal de igual (=) e escrevendo o valor que quer guardar.',
    analogyTitle: 'Potes etiquetados na cozinha',
    analogyText:
      'Imagine potes de vidro na prateleira com etiquetas coladas na frente: um pote diz "cafe", outro diz "acucar". O sinal "=" não significa "igual" da matemática aqui — ele significa "coloque dentro deste pote".',
    keyRule:
      'Nomes de variáveis não podem ter espaços (use underline, como nome_completo) e nunca começam com número.',
    visualizer: 'variable-boxes',
    exampleTitle: 'Guardando e lendo valores',
    exampleCode: `nome = "Clara"\nidade = 28\nprint(nome)\nprint(idade)`,
    exampleLines: [
      {
        code: 'nome = "Clara"',
        explanation: 'Cria uma caixinha chamada nome e guarda o texto "Clara" dentro dela.',
      },
      {
        code: 'idade = 28',
        explanation: 'Cria uma caixinha chamada idade e guarda o número 28 (números não levam aspas).',
      },
      {
        code: 'print(nome)',
        explanation: 'Abre a caixinha nome e mostra o que há dentro — note que aqui não usamos aspas em nome!',
      },
      {
        code: 'print(idade)',
        explanation: 'Abre a caixinha idade e exibe 28 na tela.',
      },
    ],
    challenge: {
      title: 'Desafio: Ficha de cadastro simples',
      instruction:
        'Crie duas variáveis: uma chamada cidade com o nome de uma cidade brasileira (entre aspas) e outra chamada temperatura com um número (por exemplo, 25). Depois, use print() para mostrar o valor das duas variáveis.',
      expectedSummary: 'Variáveis cidade (texto) e temperatura (número) criadas e exibidas.',
      starterCode: `# Crie as variáveis cidade e temperatura abaixo:\ncidade = \ntemperatura = \n\n# Mostre as duas na tela:\n`,
      solutionCode: `cidade = "Curitiba"\ntemperatura = 22\n\nprint(cidade)\nprint(temperatura)`,
      solutionExplanation:
        'Guardamos um texto em cidade (com aspas) e um número em temperatura (sem aspas), e depois exibimos o conteúdo de cada variável usando print().',
      hints: [
        'Escreva um texto com aspas depois de cidade =, por exemplo: cidade = "Recife".',
        'Para temperatura, escreva um número sem aspas, por exemplo: temperatura = 29. Em seguida, chame print(cidade) e print(temperatura).',
      ],
      liveChecks: [
        {
          id: 'has-cidade',
          label: 'Criar a variável cidade',
          check: (code) => /^\s*cidade\s*=\s*.+/m.test(code),
        },
        {
          id: 'has-temperatura',
          label: 'Criar a variável temperatura',
          check: (code) => /^\s*temperatura\s*=\s*.+/m.test(code),
        },
        {
          id: 'prints-vars',
          label: 'Exibir as variáveis com print()',
          check: (code) => /print\s*\(\s*cidade\s*\)/.test(code) && /print\s*\(\s*temperatura\s*\)/.test(code),
        },
      ],
      pythonTestScript: String.raw`
has_cidade = "cidade" in locals() and isinstance(cidade, str) and len(cidade.strip()) > 0
__test_results__.append({
    "name": "Variável 'cidade' guarda um texto",
    "passed": has_cidade,
    "feedback": f"Perfeito! cidade guarda '{cidade}'." if has_cidade else 'Crie cidade = "Nome da Cidade" usando aspas.'
})
has_temp = "temperatura" in locals() and isinstance(temperatura, (int, float)) and not isinstance(temperatura, bool)
__test_results__.append({
    "name": "Variável 'temperatura' guarda um número",
    "passed": has_temp,
    "feedback": f"Ótimo! temperatura guarda o número {temperatura}." if has_temp else "Crie temperatura = 25 (use apenas números, sem aspas)."
})
out_ok = has_cidade and has_temp and (str(cidade) in __user_stdout__) and (str(temperatura) in __user_stdout__)
__test_results__.append({
    "name": "Mostrou ambos os valores na tela",
    "passed": out_ok,
    "feedback": "Muito bem! Os dois valores apareceram na saída." if out_ok else "Use print(cidade) e print(temperatura) para exibir os valores guardados."
})
`,
    },
  },
  {
    id: 'aula-03-tipos-e-contas',
    number: 3,
    levelId: 'primeiros-passos',
    title: 'Tipos de dados e contas simples',
    subtitle: 'Textos, números inteiros, decimais e operações matemáticas',
    durationMinutes: 5,
    conceptSummary:
      'O Python trata textos e números de jeitos diferentes. Textos são chamados de str (string), números inteiros sem vírgula são int (como 10), e números quebrados usam PONTO em vez de vírgula e são float (como 4.50). Com números, o Python funciona como uma calculadora super rápida: + soma, - subtrai, * multiplica e / divide.',
    analogyTitle: 'Dinheiro na padaria',
    analogyText:
      'Se você compra 3 pães de queijo (número inteiro: 3) e cada um custa 4.50 (número decimal com ponto), o caixa multiplica 3 * 4.50 para achar o total: 13.5. Note que em programação usamos ponto (4.50) e nunca vírgula para centavos!',
    keyRule:
      'Use ponto (.) para casas decimais: 19.90 está certo, 19,90 cria dois números separados.',
    visualizer: 'data-types',
    exampleTitle: 'Calculando o total de uma compra',
    exampleCode: `preco_cafe = 6.50\nquantidade = 3\ntotal = preco_cafe * quantidade\nprint(total)`,
    exampleLines: [
      {
        code: 'preco_cafe = 6.50',
        explanation: 'Guarda um número decimal (float) usando ponto para separar os centavos.',
      },
      {
        code: 'quantidade = 3',
        explanation: 'Guarda um número inteiro (int).',
      },
      {
        code: 'total = preco_cafe * quantidade',
        explanation: 'O asterisco (*) faz a multiplicação e guarda o resultado (19.5) em total.',
      },
      {
        code: 'print(total)',
        explanation: 'Mostra 19.5 na tela.',
      },
    ],
    challenge: {
      title: 'Desafio: Dividindo a conta da pizza',
      instruction:
        'Uma pizza custou 90 reais e vai ser dividida igualmente entre 4 amigos. Crie a variável valor_pizza = 90, amigos = 4 e calcule valor_por_pessoa dividindo valor_pizza por amigos usando /. Depois exiba valor_por_pessoa com print().',
      expectedSummary: 'Cálculo exato: 90 / 4 = 22.5 exibido na tela.',
      starterCode: `valor_pizza = 90\namigos = 4\n\n# Calcule quanto cada pessoa paga:\nvalor_por_pessoa = \n\nprint(valor_por_pessoa)`,
      solutionCode: `valor_pizza = 90\namigos = 4\n\nvalor_por_pessoa = valor_pizza / amigos\n\nprint(valor_por_pessoa)`,
      solutionExplanation:
        'O operador / divide valor_pizza por amigos e devolve automaticamente um número decimal (22.5).',
      hints: [
        'Para dividir em Python, usamos a barra inclinada: valor_pizza / amigos.',
        'Complete a linha assim: valor_por_pessoa = valor_pizza / amigos',
      ],
      liveChecks: [
        {
          id: 'uses-division',
          label: 'Usar o operador de divisão (/)',
          check: (code) => /valor_por_pessoa\s*=\s*.+\/.+/.test(code),
        },
        {
          id: 'prints-result',
          label: 'Exibir valor_por_pessoa',
          check: (code) => /print\s*\(\s*valor_por_pessoa\s*\)/.test(code),
        },
      ],
      pythonTestScript: `
v_ok = "valor_por_pessoa" in locals() and abs(valor_por_pessoa - 22.5) < 0.001
__test_results__.append({
    "name": "Calculou valor_por_pessoa corretamente (22.5)",
    "passed": v_ok,
    "feedback": "Exato! Cada pessoa paga 22.5 reais." if v_ok else "Use valor_por_pessoa = valor_pizza / amigos para obter 22.5."
})
used_vars = "/" in __user_code__
__test_results__.append({
    "name": "Usou o operador de divisão (/) no código",
    "passed": used_vars,
    "feedback": "Ótimo! O computador fez a conta por você." if used_vars else "Em vez de digitar 22.5 direto, faça a conta com valor_pizza / amigos."
})
printed = "22.5" in __user_stdout__
__test_results__.append({
    "name": "Exibiu 22.5 na tela",
    "passed": printed,
    "feedback": "Saída correta exibida!" if printed else "Chame print(valor_por_pessoa) para mostrar o resultado."
})
`,
    },
  },
  {
    id: 'aula-04-fstrings',
    number: 4,
    levelId: 'primeiros-passos',
    title: 'Juntando textos com estilo (f-strings)',
    subtitle: 'Misturando frases prontas com valores de variáveis',
    durationMinutes: 5,
    conceptSummary:
      'Quase sempre queremos mostrar frases completas como "Olá, Lucas! Você tem 30 anos." em vez de valores soltos. Para isso existe a f-string: basta colocar a letra f colada antes das aspas (f"...") e colocar o nome da variável dentro de chaves {assim}.',
    analogyTitle: 'Um convite com espaços em branco',
    analogyText:
      'Pense na f-string como um convite de aniversário impresso: "Olá, {nome}, a festa começa às {hora}h!". O Python preenche cada espacinho entre chaves automaticamente com o valor atual daquela variável.',
    keyRule:
      'Não esqueça da letra f antes das aspas! Sem o f, o Python imprime literalmente "{nome}" na tela.',
    visualizer: 'fstring-builder',
    exampleTitle: 'Montando uma frase personalizada',
    exampleCode: `produto = "Livro"\npreco = 45\nmensagem = f"O {produto} custa R$ {preco}."\nprint(mensagem)`,
    exampleLines: [
      {
        code: 'produto = "Livro"',
        explanation: 'Guarda o nome do item.',
      },
      {
        code: 'preco = 45',
        explanation: 'Guarda o valor numérico.',
      },
      {
        code: 'mensagem = f"O {produto} custa R$ {preco}."',
        explanation: 'O "f" antes das aspas troca {produto} por Livro e {preco} por 45.',
      },
      {
        code: 'print(mensagem)',
        explanation: 'Exibe: O Livro custa R$ 45.',
      },
    ],
    challenge: {
      title: 'Desafio: Cartão de boas-vindas',
      instruction:
        'Com as variáveis aluno = "Marina" e curso = "Python", use uma f-string para criar a variável frase com exatamente o texto: "Bem-vinda, Marina! Seu curso é Python." e depois exiba frase com print().',
      expectedSummary: 'Saída exata: Bem-vinda, Marina! Seu curso é Python.',
      starterCode: `aluno = "Marina"\ncurso = "Python"\n\n# Monte a frase usando f-string e {aluno} e {curso}:\nfrase = f""\n\nprint(frase)`,
      solutionCode: `aluno = "Marina"\ncurso = "Python"\n\nfrase = f"Bem-vinda, {aluno}! Seu curso é {curso}."\n\nprint(frase)`,
      solutionExplanation:
        'Com f"Bem-vinda, {aluno}! Seu curso é {curso}.", o Python substitui automaticamente as variáveis dentro das chaves.',
      hints: [
        'Escreva dentro das aspas de f"": Bem-vinda, {aluno}! Seu curso é {curso}.',
        'Confira se há ponto final depois de {curso} e exclamação depois de {aluno}.',
      ],
      liveChecks: [
        {
          id: 'has-fstring',
          label: 'Usar f"..." (f-string)',
          check: (code) => /f["']/.test(code),
        },
        {
          id: 'uses-placeholders',
          label: 'Usar {aluno} e {curso} dentro das chaves',
          check: (code) => code.includes('{aluno}') && code.includes('{curso}'),
        },
      ],
      pythonTestScript: `
expected = "Bem-vinda, Marina! Seu curso é Python."
f_ok = "frase" in locals() and frase == expected
__test_results__.append({
    "name": "Variável 'frase' tem o texto exato esperado",
    "passed": f_ok,
    "feedback": "Perfeito! A frase ficou certinha." if f_ok else f"Sua frase ficou: '{locals().get('frase', '')}'. O esperado é: '{expected}'."
})
uses_f = ('{aluno}' in __user_code__) and ('{curso}' in __user_code__)
__test_results__.append({
    "name": "Usou interpolação com {aluno} e {curso}",
    "passed": uses_f,
    "feedback": "Ótimo! Se mudar o nome do aluno, a frase atualiza sozinha." if uses_f else "Use {aluno} e {curso} dentro da f-string em vez de escrever Marina e Python fixos."
})
printed = expected in __user_stdout__
__test_results__.append({
    "name": "Exibiu a frase na tela",
    "passed": printed,
    "feedback": "Cartão exibido com sucesso!" if printed else "Use print(frase) para exibir o resultado."
})
`,
    },
  },
  {
    id: 'aula-05-condicionais',
    number: 5,
    levelId: 'decisoes-e-repeticao',
    title: 'Caminhos diferentes (if, elif, else)',
    subtitle: 'Ensinando o programa a tomar decisões sozinho',
    durationMinutes: 6,
    conceptSummary:
      'Na vida real, tomamos decisões o tempo todo: "se estiver chovendo, leve guarda-chuva; senão, vá de óculos escuros". Em Python, fazemos isso com if (se), elif (senão, se) e else (senão). Tudo que pertence à decisão fica recuado 4 espaços à direita (indentação).',
    analogyTitle: 'Um semáforo de trânsito',
    analogyText:
      'Se (if) a luz for verde, siga em frente. Senão, se (elif) for amarela, reduza a velocidade. Senão (else), pare o carro. O programa só escolhe UM desses caminhos por vez — o primeiro que for verdadeiro!',
    keyRule:
      'Toda linha de if, elif e else termina com dois-pontos (:), e o código dentro dela precisa de 4 espaços de recuo.',
    visualizer: 'if-traffic-light',
    exampleTitle: 'Verificando a nota de um aluno',
    exampleCode: `nota = 7.5\n\nif nota >= 7:\n    print("Aprovado!")\nelif nota >= 5:\n    print("Recuperação")\nelse:\n    print("Reprovado")`,
    exampleLines: [
      {
        code: 'nota = 7.5',
        explanation: 'Define a nota que será avaliada.',
      },
      {
        code: 'if nota >= 7:',
        explanation: 'Pergunta: a nota é maior ou igual (>=) a 7? Como 7.5 >= 7 é verdade, entra aqui.',
      },
      {
        code: '    print("Aprovado!")',
        explanation: 'Os 4 espaços na frente dizem que esta linha só roda se o "if" for verdadeiro.',
      },
      {
        code: 'elif nota >= 5:',
        explanation: 'Só seria testado se o "if" de cima fosse falso.',
      },
      {
        code: 'else:',
        explanation: 'Plano B final: roda apenas se nenhuma condição acima for verdadeira.',
      },
    ],
    challenge: {
      title: 'Desafio: Verificador de maioridade',
      instruction:
        'A variável idade já começa valendo 20. Escreva um bloco if/else que crie a variável status: se idade >= 18, status deve receber "Maior de idade"; senão, status deve receber "Menor de idade". No final, exiba status com print().',
      expectedSummary: 'Se idade >= 18, status = "Maior de idade", senão "Menor de idade".',
      starterCode: `idade = 20\n\n# Escreva o if e else abaixo:\nif idade >= 18:\n    status = \nelse:\n    status = \n\nprint(status)`,
      solutionCode: `idade = 20\n\nif idade >= 18:\n    status = "Maior de idade"\nelse:\n    status = "Menor de idade"\n\nprint(status)`,
      solutionExplanation:
        'Comparamos idade >= 18. Quando é verdade, status guarda "Maior de idade"; caso contrário, entra no else e guarda "Menor de idade".',
      hints: [
        'Dentro do if, escreva: status = "Maior de idade"',
        'Dentro do else, escreva: status = "Menor de idade" — mantendo os 4 espaços de recuo.',
      ],
      liveChecks: [
        {
          id: 'has-if',
          label: 'Usar estrutura if com dois-pontos (:)',
          check: (code) => /if\s+idade\s*>=\s*18\s*:/.test(code),
        },
        {
          id: 'has-else',
          label: 'Usar else: para o caso contrário',
          check: (code) => /else\s*:/.test(code),
        },
      ],
      pythonTestScript: `
ok_20 = "status" in locals() and status == "Maior de idade"
__test_results__.append({
    "name": "Para idade = 20, status é 'Maior de idade'",
    "passed": ok_20,
    "feedback": "Certo! Para 20 anos, o status é Maior de idade." if ok_20 else f"Esperava 'Maior de idade', mas veio '{locals().get('status', '')}'."
})
# Testa automaticamente trocando idade = 15 no código do aluno
test_minor_ok = False
try:
    mod_code = __user_code__.replace("idade = 20", "idade = 15", 1)
    ns = {}
    exec(mod_code, ns)
    test_minor_ok = ns.get("status") == "Menor de idade"
except Exception:
    test_minor_ok = False
__test_results__.append({
    "name": "Se mudarmos idade para 15, status vira 'Menor de idade'",
    "passed": test_minor_ok,
    "feedback": "Excelente! Seu if/else funciona para qualquer idade." if test_minor_ok else "Confira o bloco else: quando idade for menor que 18, status deve ser 'Menor de idade'."
})
`,
    },
  },
  {
    id: 'aula-06-logica-booleana',
    number: 6,
    levelId: 'decisoes-e-repeticao',
    title: 'Combinando condições (and, or, not)',
    subtitle: 'Avaliando duas ou mais regras ao mesmo tempo',
    durationMinutes: 6,
    conceptSummary:
      'Muitas decisões exigem mais de uma condição. Em Python, valores lógicos são chamados de booleanos: True (Verdadeiro) ou False (Falso). Usamos "and" quando TODAS as regras precisam ser verdadeiras, "or" quando BASTA UMA ser verdadeira, e "not" para inverter um valor.',
    analogyTitle: 'Entrada em um show',
    analogyText:
      'Para entrar na pista VIP, você precisa ter ingresso AND ser maior de 18 anos (as duas coisas juntas!). Já para pagar meia-entrada, basta ser estudante OR ser idoso (um dos dois já serve!).',
    keyRule:
      'True e False sempre começam com letra maiúscula. Use == (dois sinais de igual) para comparar igualdade.',
    visualizer: 'boolean-gates',
    exampleTitle: 'Regra de frete grátis',
    exampleCode: `valor_compra = 120\neh_assinante = False\n\nif valor_compra >= 100 or eh_assinante:\n    print("Frete grátis liberado!")`,
    exampleLines: [
      {
        code: 'valor_compra = 120',
        explanation: 'Guarda o valor do carrinho de compras.',
      },
      {
        code: 'eh_assinante = False',
        explanation: 'Guarda um booleano: False significa que a pessoa não é assinante.',
      },
      {
        code: 'if valor_compra >= 100 or eh_assinante:',
        explanation: 'Como usamos "or", basta a compra ser >= 100 para toda a condição ser verdadeira!',
      },
      {
        code: '    print("Frete grátis liberado!")',
        explanation: 'Executa porque pelo menos uma das duas condições foi atendida.',
      },
    ],
    challenge: {
      title: 'Desafio: Acesso à montanha-russa',
      instruction:
        'Para ir na montanha-russa, a pessoa precisa ter altura >= 1.40 E (and) idade >= 10. Use if com "and" para definir pode_entrar = True se atender às duas regras, ou pode_entrar = False caso contrário.',
      expectedSummary: 'pode_entrar só é True quando altura >= 1.40 and idade >= 10.',
      starterCode: `altura = 1.55\nidade = 12\n\n# Verifique as duas condições juntas usando and:\nif altura >= 1.40 and idade >= 10:\n    pode_entrar = \nelse:\n    pode_entrar = \n\nprint(pode_entrar)`,
      solutionCode: `altura = 1.55\nidade = 12\n\nif altura >= 1.40 and idade >= 10:\n    pode_entrar = True\nelse:\n    pode_entrar = False\n\nprint(pode_entrar)`,
      solutionExplanation:
        'Usamos "and" para exigir que altura >= 1.40 e idade >= 10 sejam ambos verdadeiros ao mesmo tempo.',
      hints: [
        'Atribua True (com T maiúsculo e sem aspas) dentro do if.',
        'Atribua False (com F maiúsculo e sem aspas) dentro do else.',
      ],
      liveChecks: [
        {
          id: 'uses-and',
          label: 'Combinar condições com a palavra and',
          check: (code) => /\band\b/.test(code),
        },
        {
          id: 'uses-bool',
          label: 'Usar True e False (com inicial maiúscula)',
          check: (code) => /\bTrue\b/.test(code) && /\bFalse\b/.test(code),
        },
      ],
      pythonTestScript: `
ok_true = "pode_entrar" in locals() and pode_entrar is True
__test_results__.append({
    "name": "Retorna True para altura 1.55 e idade 12",
    "passed": ok_true,
    "feedback": "Correto! Ambas as regras foram atendidas." if ok_true else "Quando altura >= 1.40 e idade >= 10, pode_entrar deve ser True (sem aspas)."
})
ok_false_case = False
try:
    mod = __user_code__.replace("altura = 1.55", "altura = 1.30", 1)
    ns = {}
    exec(mod, ns)
    ok_false_case = ns.get("pode_entrar") is False
except Exception:
    ok_false_case = False
__test_results__.append({
    "name": "Retorna False se a altura for 1.30 (mesmo com idade 12)",
    "passed": ok_false_case,
    "feedback": "Perfeito! O operador 'and' exigiu as duas condições." if ok_false_case else "Com altura 1.30, pode_entrar precisa virar False."
})
`,
    },
  },
  {
    id: 'aula-07-loop-for',
    number: 7,
    levelId: 'decisoes-e-repeticao',
    title: 'Repetição automática (for e range)',
    subtitle: 'Fazendo o computador repetir tarefas sem cansar',
    durationMinutes: 6,
    conceptSummary:
      'Computadores adoram repetir tarefas. Em vez de escrever print() 100 vezes na mão, usamos o laço "for". Junto com range(inicio, fim), ele conta automaticamente passo a passo. Atenção: range(1, 6) gera 1, 2, 3, 4, 5 — o último número não entra!',
    analogyTitle: 'Lavando uma pilha de pratos',
    analogyText:
      'Em vez de dar 5 ordens separadas ("lave o prato 1, lave o prato 2..."), você diz uma regra só: "PARA cada prato de 1 até 5: ensaboe e enxágue". É exatamente isso que o "for" faz!',
    keyRule:
      'Em range(1, 6), o número inicial (1) entra, mas o final (6) marca onde parar — então vai de 1 até 5.',
    visualizer: 'for-loop-stepper',
    exampleTitle: 'Contando de 1 até 5',
    exampleCode: `for numero in range(1, 6):\n    print(f"Passo {numero}")`,
    exampleLines: [
      {
        code: 'for numero in range(1, 6):',
        explanation: 'A cada volta, a variável numero ganha o próximo valor: 1, depois 2, 3, 4 e 5.',
      },
      {
        code: '    print(f"Passo {numero}")',
        explanation: 'Executa 5 vezes seguidas, uma para cada valor de numero.',
      },
    ],
    challenge: {
      title: 'Desafio: Soma de 1 até 10',
      instruction:
        'Use um laço for com range(1, 11) para somar todos os números de 1 até 10 dentro da variável soma_total. No final, exiba soma_total com print().',
      expectedSummary: 'soma_total deve terminar valendo 55 (1+2+3+...+10).',
      starterCode: `soma_total = 0\n\n# Faça um for de 1 até 10 e acumule em soma_total:\nfor numero in range(1, 11):\n    \n\nprint(soma_total)`,
      solutionCode: `soma_total = 0\n\nfor numero in range(1, 11):\n    soma_total = soma_total + numero\n\nprint(soma_total)`,
      solutionExplanation:
        'Começamos com soma_total = 0 e, em cada volta do for, somamos o numero atual ao total acumulado (também é possível escrever soma_total += numero).',
      hints: [
        'Dentro do for (com 4 espaços), adicione numero ao valor atual de soma_total: soma_total = soma_total + numero.',
        'Você também pode usar o atalho soma_total += numero, que faz exatamente a mesma coisa.',
      ],
      liveChecks: [
        {
          id: 'uses-for',
          label: 'Usar laço for com range',
          check: (code) => /for\s+\w+\s+in\s+range/.test(code),
        },
        {
          id: 'accumulates',
          label: 'Somar valores em soma_total',
          check: (code) => /soma_total\s*(\+=|=\s*soma_total\s*\+)/.test(code),
        },
      ],
      pythonTestScript: `
ok_sum = "soma_total" in locals() and soma_total == 55
__test_results__.append({
    "name": "soma_total vale exatamente 55",
    "passed": ok_sum,
    "feedback": "Acertou! A soma de 1 até 10 é 55." if ok_sum else f"soma_total ficou {locals().get('soma_total', None)}. Lembre que range(1, 11) vai de 1 a 10."
})
has_for = "for " in __user_code__ and "range" in __user_code__
__test_results__.append({
    "name": "Usou um laço for com range()",
    "passed": has_for,
    "feedback": "Excelente! Você automatizou a soma com um loop." if has_for else "Use for numero in range(1, 11): para calcular com repetição."
})
printed = "55" in __user_stdout__
__test_results__.append({
    "name": "Exibiu 55 na tela",
    "passed": printed,
    "feedback": "Resultado exibido corretamente!" if printed else "Chame print(soma_total) fora do for."
})
`,
    },
  },
  {
    id: 'aula-08-loop-while',
    number: 8,
    levelId: 'decisoes-e-repeticao',
    title: 'Repetindo enquanto for verdade (while)',
    subtitle: 'Loops controlados por uma condição até atingir uma meta',
    durationMinutes: 6,
    conceptSummary:
      'Use "for" quando você já sabe quantas voltas quer dar. Use "while" (enquanto) quando quer repetir até uma condição deixar de ser verdadeira. O cuidado mais importante: sempre mude a variável de controle dentro do while para que o loop saiba a hora de parar!',
    analogyTitle: 'Enchendo uma garrafa de água',
    analogyText:
      'Você não diz "derrame 7 gotas". Você diz: "ENQUANTO a garrafa não estiver cheia, continue colocando água". Assim que enche, a condição fica falsa e você para.',
    keyRule:
      'Todo while precisa de um passo que aproxime o programa da saída (como contador += 1), senão ele vira um loop infinito.',
    visualizer: 'while-battery',
    exampleTitle: 'Contagem regressiva de foguete',
    exampleCode: `contador = 3\n\nwhile contador > 0:\n    print(contador)\n    contador -= 1\n\nprint("Decolar!")`,
    exampleLines: [
      {
        code: 'contador = 3',
        explanation: 'Começa a contagem no número 3.',
      },
      {
        code: 'while contador > 0:',
        explanation: 'Enquanto contador for maior que zero, repete o bloco abaixo.',
      },
      {
        code: '    print(contador)',
        explanation: 'Mostra o número atual (3, depois 2, depois 1).',
      },
      {
        code: '    contador -= 1',
        explanation: 'Diminui 1 do contador a cada volta — essencial para o loop terminar!',
      },
      {
        code: 'print("Decolar!")',
        explanation: 'Sem recuo: só executa depois que o while termina (quando contador chega a 0).',
      },
    ],
    challenge: {
      title: 'Desafio: Economizando para uma bicicleta',
      instruction:
        'Você começa com saldo = 0 e guarda 50 reais por mês. Use um loop while para repetir enquanto saldo < 200: a cada volta, adicione 50 ao saldo e adicione 1 à variável meses. Ao final, mostre meses com print().',
      expectedSummary: 'saldo chega a 200 após 4 meses (meses == 4).',
      starterCode: `saldo = 0\nmeses = 0\n\n# Enquanto saldo for menor que 200, guarde 50 e conte +1 mês:\nwhile saldo < 200:\n    \n\nprint(meses)`,
      solutionCode: `saldo = 0\nmeses = 0\n\nwhile saldo < 200:\n    saldo += 50\n    meses += 1\n\nprint(meses)`,
      solutionExplanation:
        'A cada repetição, saldo sobe de 50 em 50 (50, 100, 150, 200) e meses sobe de 1 em 1. Quando saldo chega a 200, saldo < 200 fica falso e o loop encerra.',
      hints: [
        'Dentro do while, some 50 em saldo: saldo += 50 (ou saldo = saldo + 50).',
        'Logo abaixo, na mesma indentação, conte o mês: meses += 1.',
      ],
      liveChecks: [
        {
          id: 'has-while',
          label: 'Usar loop while saldo < 200:',
          check: (code) => /while\s+saldo\s*<\s*200\s*:/.test(code),
        },
        {
          id: 'updates-vars',
          label: 'Atualizar saldo e meses dentro do while',
          check: (code) => /saldo\s*(\+=|=)/.test(code) && /meses\s*(\+=|=)/.test(code),
        },
      ],
      pythonTestScript: `
ok_saldo = "saldo" in locals() and saldo == 200
__test_results__.append({
    "name": "saldo atingiu exatamente 200",
    "passed": ok_saldo,
    "feedback": "Meta batida! saldo chegou a 200." if ok_saldo else f"saldo terminou em {locals().get('saldo', None)}, mas deveria ser 200."
})
ok_meses = "meses" in locals() and meses == 4
__test_results__.append({
    "name": "Levou exatamente 4 meses",
    "passed": ok_meses,
    "feedback": "Perfeito! 4 meses guardando 50 reais dá 200." if ok_meses else f"meses ficou {locals().get('meses', None)}, mas deveria ser 4."
})
ok_print = "4" in __user_stdout__
__test_results__.append({
    "name": "Exibiu o total de meses na tela",
    "passed": ok_print,
    "feedback": "Saída confirmada!" if ok_print else "Mostre o resultado com print(meses)."
})
`,
    },
  },
];
