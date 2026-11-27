import type { Lesson } from '../types/curriculum';

export const LESSONS_PART_2: Lesson[] = [
  {
    id: 'aula-09-listas',
    number: 9,
    levelId: 'estruturas-e-funcoes',
    title: 'Listas: sua lista de compras (list)',
    subtitle: 'Guardando vários itens em ordem dentro de uma única variável',
    durationMinutes: 6,
    conceptSummary:
      'Em vez de criar fruta1, fruta2, fruta3, podemos guardar tudo em uma lista usando colchetes [ ]. Cada item tem uma posição (índice) que começa SEMPRE no ZERO! Você pode adicionar novos itens no final usando .append() e descobrir o tamanho da lista com len().',
    analogyTitle: 'Vagões numerados de um trem',
    analogyText:
      'Uma lista é como um trem onde o primeiro vagão é o número 0, o segundo é o 1, o terceiro é o 2. Para pegar o primeiro item de compras, escrevemos compras[0]. Para engatar um vagão novo no final, usamos compras.append("café").',
    keyRule:
      'Em Python, o primeiro item de qualquer lista está no índice [0], e o último pode ser acessado com [-1].',
    visualizer: 'list-indices',
    exampleTitle: 'Criando, acessando e adicionando itens',
    exampleCode: `frutas = ["maçã", "banana", "uva"]\nprint(frutas[0])\nfrutas.append("manga")\nprint(len(frutas))`,
    exampleLines: [
      {
        code: 'frutas = ["maçã", "banana", "uva"]',
        explanation: 'Cria uma lista com 3 textos separados por vírgula entre colchetes.',
      },
      {
        code: 'print(frutas[0])',
        explanation: 'Acessa o primeiro item (índice 0): exibe "maçã".',
      },
      {
        code: 'frutas.append("manga")',
        explanation: 'Adiciona "manga" no final da lista.',
      },
      {
        code: 'print(len(frutas))',
        explanation: 'len() conta quantos itens existem agora na lista: exibe 4.',
      },
    ],
    challenge: {
      title: 'Desafio: Organizando sua playlist',
      instruction:
        'Comece com playlist = ["Samba", "MPB"]. Primeiro, adicione "Bossa Nova" no final usando .append(). Depois, guarde o primeiro item da lista na variável primeira_musica e o tamanho total na variável total_musicas usando len().',
      expectedSummary: 'playlist com 3 itens, primeira_musica == "Samba" e total_musicas == 3.',
      starterCode: `playlist = ["Samba", "MPB"]\n\n# 1. Adicione "Bossa Nova" à playlist:\n\n# 2. Pegue o primeiro item e o total de músicas:\nprimeira_musica = \ntotal_musicas = \n\nprint(primeira_musica, total_musicas)`,
      solutionCode: `playlist = ["Samba", "MPB"]\n\nplaylist.append("Bossa Nova")\nprimeira_musica = playlist[0]\ntotal_musicas = len(playlist)\n\nprint(primeira_musica, total_musicas)`,
      solutionExplanation:
        'playlist.append("Bossa Nova") acrescenta o terceiro item. playlist[0] lê o primeiro item ("Samba") e len(playlist) devolve 3.',
      hints: [
        'Use playlist.append("Bossa Nova") na linha em branco.',
        'Lembre-se: o primeiro item é playlist[0] e o tamanho é len(playlist).',
      ],
      liveChecks: [
        {
          id: 'uses-append',
          label: 'Usar .append() para adicionar item',
          check: (code) => /playlist\.append\s*\(/.test(code),
        },
        {
          id: 'uses-index-zero',
          label: 'Acessar índice [0]',
          check: (code) => /playlist\s*\[\s*0\s*\]/.test(code),
        },
        {
          id: 'uses-len',
          label: 'Usar len(playlist)',
          check: (code) => /len\s*\(\s*playlist\s*\)/.test(code),
        },
      ],
      pythonTestScript: `
ok_list = "playlist" in locals() and playlist == ["Samba", "MPB", "Bossa Nova"]
__test_results__.append({
    "name": "playlist contém os 3 estilos na ordem certa",
    "passed": ok_list,
    "feedback": "Perfeito! 'Bossa Nova' foi adicionada ao final." if ok_list else f"playlist ficou {locals().get('playlist', None)}. Use playlist.append('Bossa Nova')."
})
ok_first = "primeira_musica" in locals() and primeira_musica == "Samba"
__test_results__.append({
    "name": "primeira_musica é 'Samba'",
    "passed": ok_first,
    "feedback": "Certo! Índice [0] sempre pega o primeiro item." if ok_first else "Atribua primeira_musica = playlist[0]."
})
ok_len = "total_musicas" in locals() and total_musicas == 3
__test_results__.append({
    "name": "total_musicas vale 3",
    "passed": ok_len,
    "feedback": "Muito bem! len(playlist) contou os 3 itens." if ok_len else "Use total_musicas = len(playlist)."
})
`,
    },
  },
  {
    id: 'aula-10-dicionarios',
    number: 10,
    levelId: 'estruturas-e-funcoes',
    title: 'Dicionários: agenda de contatos (dict)',
    subtitle: 'Guardando pares de chave e valor para encontrar dados pelo nome',
    durationMinutes: 6,
    conceptSummary:
      'Nas listas você busca dados pela posição (0, 1, 2). Já no dicionário (dict), você guarda dados em pares de CHAVE: VALOR dentro de chaves { }. Assim, você busca uma informação diretamente pelo nome da etiqueta, como contato["telefone"].',
    analogyTitle: 'A agenda do seu celular',
    analogyText:
      'Na agenda do celular, você não procura "o contato número 14". Você procura pelo nome ("Mãe") e encontra o telefone dela. No dicionário Python, o nome é a chave e o telefone é o valor!',
    keyRule:
      'Dicionários usam chaves { "chave": valor } com dois-pontos entre a chave e o valor, e vírgula entre cada par.',
    visualizer: 'dict-phonebook',
    exampleTitle: 'Criando e atualizando um perfil',
    exampleCode: `perfil = {"nome": "Rafael", "nivel": 1}\nperfil["cidade"] = "Salvador"\nprint(perfil["nome"])\nprint(perfil)`,
    exampleLines: [
      {
        code: 'perfil = {"nome": "Rafael", "nivel": 1}',
        explanation: 'Cria um dicionário com duas chaves: "nome" e "nivel".',
      },
      {
        code: 'perfil["cidade"] = "Salvador"',
        explanation: 'Adiciona uma nova chave "cidade" com o valor "Salvador" no dicionário.',
      },
      {
        code: 'print(perfil["nome"])',
        explanation: 'Busca diretamente o valor guardado na chave "nome": exibe Rafael.',
      },
      {
        code: 'print(perfil)',
        explanation: 'Exibe todos os pares chave: valor do dicionário.',
      },
    ],
    challenge: {
      title: 'Desafio: Ficha de um livro',
      instruction:
        'Crie um dicionário chamado livro com as chaves "titulo" (valor "Dom Casmurro") e "paginas" (valor 256). Depois, adicione a chave "lido" com valor True. Por fim, exiba o título usando print(livro["titulo"]).',
      expectedSummary: 'Dicionário livro com "titulo", "paginas" e "lido": True.',
      starterCode: `# Crie o dicionário livro abaixo:\nlivro = {\n    "titulo": "Dom Casmurro",\n    \n}\n\n# Adicione a chave "lido" com valor True:\n\nprint(livro["titulo"])`,
      solutionCode: `livro = {\n    "titulo": "Dom Casmurro",\n    "paginas": 256\n}\n\nlivro["lido"] = True\n\nprint(livro["titulo"])`,
      solutionExplanation:
        'Definimos "titulo" e "paginas" na criação do dicionário e acrescentamos "lido" depois usando livro["lido"] = True.',
      hints: [
        'Dentro das chaves { }, adicione a linha: "paginas": 256',
        'Fora das chaves, adicione a nova chave escrevendo: livro["lido"] = True',
      ],
      liveChecks: [
        {
          id: 'has-dict',
          label: 'Criar dicionário livro com chaves { }',
          check: (code) => /livro\s*=\s*\{/.test(code),
        },
        {
          id: 'has-keys',
          label: 'Incluir "paginas" e "lido"',
          check: (code) => code.includes('"paginas"') && code.includes('"lido"'),
        },
      ],
      pythonTestScript: String.raw`
is_dict = "livro" in locals() and isinstance(livro, dict)
__test_results__.append({
    "name": "Criou o dicionário 'livro'",
    "passed": is_dict,
    "feedback": "Ótimo! livro é um dicionário válido." if is_dict else "Crie livro = { ... } usando chaves."
})
keys_ok = is_dict and livro.get("titulo") == "Dom Casmurro" and livro.get("paginas") == 256 and livro.get("lido") is True
__test_results__.append({
    "name": "Contém titulo='Dom Casmurro', paginas=256 e lido=True",
    "passed": keys_ok,
    "feedback": "Todos os pares chave:valor estão certinhos!" if keys_ok else f"Seu dicionário está assim: {locals().get('livro', {})}. Confira os valores pedidos."
})
printed = "Dom Casmurro" in __user_stdout__
__test_results__.append({
    "name": "Exibiu o título do livro",
    "passed": printed,
    "feedback": "Título exibido na tela!" if printed else 'Use print(livro["titulo"]) para mostrar o título.'
})
`,
    },
  },
  {
    id: 'aula-11-funcoes',
    number: 11,
    levelId: 'estruturas-e-funcoes',
    title: 'Funções: suas próprias receitas (def)',
    subtitle: 'Criando blocos reutilizáveis que recebem dados e devolvem respostas',
    durationMinutes: 7,
    conceptSummary:
      'Quando uma lógica vai ser usada várias vezes, nós a empacotamos em uma função com a palavra "def". A função recebe ingredientes (parâmetros) dentro dos parênteses, processa o cálculo e devolve o resultado pronto usando "return".',
    analogyTitle: 'Um liquidificador na cozinha',
    analogyText:
      'Você cria o liquidificador uma vez (def). Toda vez que quiser suco, você joga a fruta dentro (parâmetro), aperta o botão (chama a função) e recebe o suco pronto no copo (return). Não precisa montar outro liquidificador!',
    keyRule:
      'print() apenas mostra algo na tela; return entrega o resultado de volta para o seu programa usar em outras contas.',
    visualizer: 'function-blender',
    exampleTitle: 'Criando e chamando uma função',
    exampleCode: `def dobrar(numero):\n    return numero * 2\n\nresultado = dobrar(7)\nprint(resultado)`,
    exampleLines: [
      {
        code: 'def dobrar(numero):',
        explanation: 'Define uma nova função chamada dobrar que espera receber um valor chamado numero.',
      },
      {
        code: '    return numero * 2',
        explanation: 'Calcula o dobro e devolve esse valor para quem chamou a função.',
      },
      {
        code: 'resultado = dobrar(7)',
        explanation: 'Chama a função enviando 7 e guarda o retorno (14) dentro de resultado.',
      },
      {
        code: 'print(resultado)',
        explanation: 'Exibe 14 na tela.',
      },
    ],
    challenge: {
      title: 'Desafio: Calculadora de desconto',
      instruction:
        'Crie uma função chamada aplicar_desconto(preco, percentual) que devolva (usando return) o preço final com o desconto aplicado. Exemplo: aplicar_desconto(100, 10) deve retornar 90.0.',
      expectedSummary: 'Função aplicar_desconto(preco, percentual) retorna preco - (preco * percentual / 100).',
      starterCode: `# Defina a função aplicar_desconto abaixo:\ndef aplicar_desconto(preco, percentual):\n    \n\n# Teste sua função:\nprint(aplicar_desconto(100, 10))`,
      solutionCode: `def aplicar_desconto(preco, percentual):\n    desconto = preco * (percentual / 100)\n    return preco - desconto\n\nprint(aplicar_desconto(100, 10))`,
      solutionExplanation:
        'Calculamos quanto vale o desconto (preco * percentual / 100) e devolvemos preco menos esse desconto com return.',
      hints: [
        'O valor do desconto é preco * percentual / 100. Subtraia isso do preco original.',
        'Use return preco - (preco * percentual / 100) com 4 espaços de recuo dentro do def.',
      ],
      liveChecks: [
        {
          id: 'has-def',
          label: 'Definir def aplicar_desconto(preco, percentual):',
          check: (code) => /def\s+aplicar_desconto\s*\(/.test(code),
        },
        {
          id: 'has-return',
          label: 'Devolver o resultado com return',
          check: (code) => /\breturn\b/.test(code),
        },
      ],
      pythonTestScript: `
fn = locals().get("aplicar_desconto")
is_fn = callable(fn)
__test_results__.append({
    "name": "Definiu a função aplicar_desconto",
    "passed": is_fn,
    "feedback": "Função encontrada!" if is_fn else "Crie a função com: def aplicar_desconto(preco, percentual):"
})
if is_fn:
    r1 = fn(100, 10)
    ok1 = r1 is not None and abs(r1 - 90) < 0.001
    __test_results__.append({
        "name": "aplicar_desconto(100, 10) retorna 90",
        "passed": ok1,
        "feedback": "Perfeito! 10% de desconto em 100 dá 90." if ok1 else f"Retornou {r1} em vez de 90. Lembrou de usar return?"
    })
    r2 = fn(200, 25)
    ok2 = r2 is not None and abs(r2 - 150) < 0.001
    __test_results__.append({
        "name": "aplicar_desconto(200, 25) retorna 150",
        "passed": ok2,
        "feedback": "Excelente! Funciona para qualquer preço e percentual." if ok2 else f"Para (200, 25), retornou {r2} em vez de 150."
    })
`,
    },
  },
  {
    id: 'aula-12-try-except',
    number: 12,
    levelId: 'estruturas-e-funcoes',
    title: 'Tratando imprevistos (try e except)',
    subtitle: 'Protegendo seu programa contra erros inesperados sem travar',
    durationMinutes: 6,
    conceptSummary:
      'No mundo real, coisas dão errado: alguém tenta dividir um número por zero ou digita letras onde deveria ter números. Com "try" (tente) e "except" (caso dê erro), você cria uma rede de segurança para responder com educação em vez de deixar o programa quebrar.',
    analogyTitle: 'Rede de proteção no trapézio',
    analogyText:
      'O bloco "try" é o acrobata fazendo o salto. Se tudo der certo, o show segue. Se escorregar (der um erro), a rede "except" segura a queda suavemente e evita um acidente.',
    keyRule:
      'Prefira capturar erros específicos (como except ZeroDivisionError:) em vez de engolir qualquer erro sem saber qual foi.',
    visualizer: 'try-safety-net',
    exampleTitle: 'Convertendo texto para número com segurança',
    exampleCode: `entrada = "abc"\n\ntry:\n    numero = int(entrada)\n    print(numero * 2)\nexcept ValueError:\n    print("Isso não é um número válido.")`,
    exampleLines: [
      {
        code: 'try:',
        explanation: 'Avisa ao Python: "tente executar o bloco abaixo com cuidado".',
      },
      {
        code: '    numero = int(entrada)',
        explanation: 'Tenta transformar "abc" em inteiro — isso dispara um ValueError.',
      },
      {
        code: 'except ValueError:',
        explanation: 'Captura exatamente o erro de valor inválido, evitando que o programa pare bruscamente.',
      },
      {
        code: '    print("Isso não é um número válido.")',
        explanation: 'Mostra uma mensagem amigável para o usuário.',
      },
    ],
    challenge: {
      title: 'Desafio: Divisão à prova de falhas',
      instruction:
        'Crie a função dividir_seguro(a, b). Dentro dela, use try para retornar a / b. Se b for zero (ZeroDivisionError), use except ZeroDivisionError: para retornar a frase "Não é possível dividir por zero".',
      expectedSummary: 'dividir_seguro(10, 2) -> 5.0 e dividir_seguro(10, 0) -> mensagem segura.',
      starterCode: `def dividir_seguro(a, b):\n    try:\n        \n    except ZeroDivisionError:\n        \n\nprint(dividir_seguro(10, 2))\nprint(dividir_seguro(10, 0))`,
      solutionCode: `def dividir_seguro(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return "Não é possível dividir por zero"`,
      solutionExplanation:
        'Quando b é diferente de zero, try retorna a / b normalmente. Quando b é 0, o except intercepta o ZeroDivisionError e devolve o aviso amigável.',
      hints: [
        'Dentro do try, escreva: return a / b',
        'Dentro do except ZeroDivisionError:, escreva: return "Não é possível dividir por zero"',
      ],
      liveChecks: [
        {
          id: 'has-try-except',
          label: 'Usar blocos try: e except ZeroDivisionError:',
          check: (code) => /try\s*:/.test(code) && /except\s+ZeroDivisionError\s*:/.test(code),
        },
      ],
      pythonTestScript: `
fn = locals().get("dividir_seguro")
is_fn = callable(fn)
__test_results__.append({
    "name": "Definiu a função dividir_seguro",
    "passed": is_fn,
    "feedback": "Função encontrada!" if is_fn else "Mantenha def dividir_seguro(a, b):"
})
if is_fn:
    r1 = fn(10, 2)
    ok1 = r1 == 5.0
    __test_results__.append({
        "name": "dividir_seguro(10, 2) retorna 5.0",
        "passed": ok1,
        "feedback": "Divisão normal funcionando!" if ok1 else f"Esperava 5.0, retornou {r1}."
    })
    r2 = fn(10, 0)
    ok2 = r2 == "Não é possível dividir por zero"
    __test_results__.append({
        "name": "dividir_seguro(10, 0) captura o erro e retorna a mensagem segura",
        "passed": ok2,
        "feedback": "Rede de segurança ativada perfeitamente!" if ok2 else f"Esperava 'Não é possível dividir por zero', retornou {r2!r}."
    })
`,
    },
  },
  {
    id: 'aula-13-list-comprehension',
    number: 13,
    levelId: 'python-avancado',
    title: 'List Comprehensions (Listas em uma linha)',
    subtitle: 'Transformando e filtrando listas do jeito elegante do Python',
    durationMinutes: 7,
    conceptSummary:
      'Até aqui, para criar uma nova lista a partir de outra, precisávamos de 4 linhas com lista vazia, for e .append(). No nível avançado de Python, usamos List Comprehension: uma forma compacta e super legível de transformar e filtrar dados dentro de colchetes: [expressao for item in lista if condicao].',
    analogyTitle: 'Uma esteira de triagem de frutas',
    analogyText:
      'Imagine uma esteira automática: as frutas passam (for fruta in caixa), um sensor escolhe só as maduras (if madura), e na saída elas já saem embaladas (embalar(fruta)) — tudo em um único movimento fluido!',
    keyRule:
      'Leia da esquerda para a direita: [O QUE EU QUERO | PARA CADA ITEM DA LISTA | SE ATENDER À REGRA].',
    visualizer: 'comprehension-filter',
    exampleTitle: 'Pegando o dobro apenas dos números pares',
    exampleCode: `numeros = [1, 2, 3, 4, 5, 6]\npares_dobrados = [n * 2 for n in numeros if n % 2 == 0]\nprint(pares_dobrados)`,
    exampleLines: [
      {
        code: 'numeros = [1, 2, 3, 4, 5, 6]',
        explanation: 'Lista original de números.',
      },
      {
        code: 'pares_dobrados = [n * 2 for n in numeros if n % 2 == 0]',
        explanation: 'O operador % calcula o resto da divisão: se n % 2 == 0, o número é par; então guarda n * 2.',
      },
      {
        code: 'print(pares_dobrados)',
        explanation: 'Exibe [4, 8, 12] — rápido, limpo e em uma única linha!',
      },
    ],
    challenge: {
      title: 'Desafio: Filtrando notas aprovadas com bônus',
      instruction:
        'Dada a lista notas = [4, 7, 5, 9, 8, 3], use uma List Comprehension para criar a lista aprovadas_com_bonus contendo apenas as notas >= 7, somando +1 ponto em cada uma (ex: 7 vira 8, 9 vira 10, 8 vira 9).',
      expectedSummary: 'aprovadas_com_bonus deve ser [8, 10, 9] criada com List Comprehension.',
      starterCode: `notas = [4, 7, 5, 9, 8, 3]\n\n# Use List Comprehension para filtrar notas >= 7 e somar 1:\naprovadas_com_bonus = []\n\nprint(aprovadas_com_bonus)`,
      solutionCode: `notas = [4, 7, 5, 9, 8, 3]\n\naprovadas_com_bonus = [n + 1 for n in notas if n >= 7]\n\nprint(aprovadas_com_bonus)`,
      solutionExplanation:
        'O filtro if n >= 7 seleciona [7, 9, 8] e a expressão n + 1 transforma cada uma em [8, 10, 9].',
      hints: [
        'A estrutura é: [n + 1 for n in notas if ...]',
        'Complete a condição do filtro com: if n >= 7',
      ],
      liveChecks: [
        {
          id: 'uses-comp',
          label: 'Usar formato de List Comprehension [... for ... in ... if ...]',
          check: (code) => /\[.+\bfor\b.+\bin\b.+\bif\b.+\]/.test(code),
        },
      ],
      pythonTestScript: String.raw`
ok_val = "aprovadas_com_bonus" in locals() and aprovadas_com_bonus == [8, 10, 9]
__test_results__.append({
    "name": "aprovadas_com_bonus é igual a [8, 10, 9]",
    "passed": ok_val,
    "feedback": "Perfeito! Apenas as notas >= 7 receberam +1 ponto." if ok_val else f"Resultado atual: {locals().get('aprovadas_com_bonus', None)}. Esperado: [8, 10, 9]."
})
import re
has_comp = bool(re.search(r"\[[^\]]+\bfor\b[^\]]+\bin\b[^\]]+\]", __user_code__))
__test_results__.append({
    "name": "Escreveu usando List Comprehension",
    "passed": has_comp,
    "feedback": "Código limpo e verdadeiramente pythônico!" if has_comp else "Monte a lista dentro dos colchetes usando [n + 1 for n in notas if n >= 7]."
})
`,
    },
  },
  {
    id: 'aula-14-args-kwargs-lambda',
    number: 14,
    levelId: 'python-avancado',
    title: 'Funções flexíveis (*args, **kwargs e lambda)',
    subtitle: 'Aceitando quantos argumentos quiser e criando funções rápidas',
    durationMinutes: 8,
    conceptSummary:
      'Às vezes você não sabe quantos valores alguém vai passar para sua função — podem ser 2 ou 20! Colocar *args recebe todos os valores extras como uma sequência, e **kwargs recebe pares nome=valor como um dicionário. Já "lambda" cria pequenas funções anônimas de uma linha, ótimas para ordenação e filtros.',
    analogyTitle: 'Um carrinho de supermercado elástico',
    analogyText:
      'Uma função comum é uma bandeja com 2 lugares exatos. Usar *args é como levar um carrinho de supermercado: cabem 1, 5 ou 30 produtos sem precisar mudar a função!',
    keyRule:
      'O asterisco (*) empacota argumentos posicionais extras em uma tupla; dois asteriscos (**) empacotam argumentos nomeados em um dicionário.',
    visualizer: 'flexible-args',
    exampleTitle: 'Somando qualquer quantidade de números',
    exampleCode: `def somar_tudo(*numeros):\n    return sum(numeros)\n\nprint(somar_tudo(10, 20))\nprint(somar_tudo(1, 2, 3, 4, 5))`,
    exampleLines: [
      {
        code: 'def somar_tudo(*numeros):',
        explanation: 'O asterisco (*) junta todos os números enviados dentro da tupla numeros.',
      },
      {
        code: '    return sum(numeros)',
        explanation: 'sum() é uma função nativa do Python que soma todos os elementos de uma coleção.',
      },
      {
        code: 'print(somar_tudo(10, 20))',
        explanation: 'Funciona com 2 argumentos: retorna 30.',
      },
      {
        code: 'print(somar_tudo(1, 2, 3, 4, 5))',
        explanation: 'A mesma função também aceita 5 argumentos: retorna 15!',
      },
    ],
    challenge: {
      title: 'Desafio: Média flexível com *args',
      instruction:
        'Crie uma função chamada calcular_media(*notas) que aceite qualquer quantidade de números e retorne a média deles (soma dividida pela quantidade). Se nenhum número for passado, retorne 0.',
      expectedSummary: 'calcular_media(10, 8) -> 9.0, calcular_media(6, 7, 8, 9) -> 7.5, calcular_media() -> 0.',
      starterCode: `def calcular_media(*notas):\n    # Se não recebeu nenhuma nota, retorne 0\n    # Senão, retorne sum(notas) / len(notas)\n    \n\nprint(calcular_media(10, 8))\nprint(calcular_media(6, 7, 8, 9))\nprint(calcular_media())`,
      solutionCode: `def calcular_media(*notas):\n    if len(notas) == 0:\n        return 0\n    return sum(notas) / len(notas)\n\nprint(calcular_media(10, 8))\nprint(calcular_media(6, 7, 8, 9))\nprint(calcular_media())`,
      solutionExplanation:
        'Verificamos primeiro se len(notas) == 0 para evitar divisão por zero. Caso contrário, dividimos sum(notas) por len(notas).',
      hints: [
        'Use if len(notas) == 0: return 0 logo no início da função.',
        'Na linha seguinte, devolva sum(notas) / len(notas).',
      ],
      liveChecks: [
        {
          id: 'uses-star-args',
          label: 'Usar *notas na assinatura da função',
          check: (code) => /def\s+calcular_media\s*\(\s*\*\w+\s*\)/.test(code),
        },
        {
          id: 'handles-empty',
          label: 'Tratar caso sem argumentos (retornar 0)',
          check: (code) => /return\s+0\b/.test(code),
        },
      ],
      pythonTestScript: `
fn = locals().get("calcular_media")
is_fn = callable(fn)
__test_results__.append({
    "name": "Definiu calcular_media(*notas)",
    "passed": is_fn,
    "feedback": "Função encontrada!" if is_fn else "Crie def calcular_media(*notas):"
})
if is_fn:
    r1 = fn(10, 8)
    __test_results__.append({
        "name": "calcular_media(10, 8) retorna 9.0",
        "passed": r1 == 9.0,
        "feedback": "Média de 2 notas correta!" if r1 == 9.0 else f"Esperava 9.0, retornou {r1}."
    })
    r2 = fn(6, 7, 8, 9)
    __test_results__.append({
        "name": "calcular_media(6, 7, 8, 9) retorna 7.5",
        "passed": r2 == 7.5,
        "feedback": "Aceitou 4 notas com flexibilidade!" if r2 == 7.5 else f"Esperava 7.5, retornou {r2}."
    })
    r3 = fn()
    __test_results__.append({
        "name": "calcular_media() sem argumentos retorna 0",
        "passed": r3 == 0,
        "feedback": "Caso vazio protegido contra divisão por zero!" if r3 == 0 else f"Sem argumentos deveria retornar 0, mas retornou {r3}."
    })
`,
    },
  },
  {
    id: 'aula-15-poo-classes',
    number: 15,
    levelId: 'python-avancado',
    title: 'Programação Orientada a Objetos (Classes)',
    subtitle: 'Criando seus próprios moldes com dados e comportamentos juntos',
    durationMinutes: 8,
    conceptSummary:
      'Em projetos maiores, agrupamos dados (atributos) e ações (métodos) dentro de uma Classe (class). O método especial __init__ prepara cada novo objeto quando ele nasce, e "self" significa "este objeto específico".',
    analogyTitle: 'Forma de bolo e bolos prontos',
    analogyText:
      'A Classe é a forma de bolo (o molde). Cada Objeto criado a partir dela é um bolo de verdade: você pode fazer um bolo de chocolate e outro de cenoura usando a mesma forma. O "self" é a forma de cada bolo apontar para si mesmo.',
    keyRule:
      'Todo método dentro de uma classe recebe "self" como primeiro parâmetro, e nomes de classes começam com Letra Maiúscula (ex: ContaBancaria).',
    visualizer: 'class-blueprint',
    exampleTitle: 'Um molde simples de Cachorro',
    exampleCode: `class Cachorro:\n    def __init__(self, nome):\n        self.nome = nome\n\n    def latir(self):\n        return f"{self.nome} diz: Au au!"\n\nrex = Cachorro("Rex")\nprint(rex.latir())`,
    exampleLines: [
      {
        code: 'class Cachorro:',
        explanation: 'Cria o molde (classe) chamado Cachorro.',
      },
      {
        code: '    def __init__(self, nome):',
        explanation: 'Construtor: roda automaticamente quando fazemos Cachorro("Rex").',
      },
      {
        code: '        self.nome = nome',
        explanation: 'Guarda o nome dentro deste cachorro específico.',
      },
      {
        code: '    def latir(self):',
        explanation: 'Define uma ação (método) que todo cachorro sabe fazer.',
      },
      {
        code: 'rex = Cachorro("Rex")',
        explanation: 'Cria um objeto real (instância) a partir do molde.',
      },
    ],
    challenge: {
      title: 'Desafio: Sua primeira Conta Bancária',
      instruction:
        'Crie a classe ContaBancaria com __init__(self, titular, saldo=0) que guarda self.titular e self.saldo. Adicione o método depositar(self, valor) que soma valor a self.saldo e retorna o novo saldo.',
      expectedSummary: 'Classe ContaBancaria com titular, saldo inicial e método depositar(valor).',
      starterCode: `class ContaBancaria:\n    def __init__(self, titular, saldo=0):\n        self.titular = titular\n        self.saldo = saldo\n\n    # Crie o método depositar(self, valor) abaixo:\n    \n\nconta = ContaBancaria("Ana", 100)\nprint(conta.depositar(50))`,
      solutionCode: `class ContaBancaria:\n    def __init__(self, titular, saldo=0):\n        self.titular = titular\n        self.saldo = saldo\n\n    def depositar(self, valor):\n        self.saldo += valor\n        return self.saldo\n\nconta = ContaBancaria("Ana", 100)\nprint(conta.depositar(50))`,
      solutionExplanation:
        'O método depositar recebe self e valor, atualiza self.saldo += valor e devolve self.saldo atualizado.',
      hints: [
        'Defina o método dentro da classe (com 4 espaços): def depositar(self, valor):',
        'Dentro do método (com 8 espaços), faça self.saldo += valor e depois return self.saldo.',
      ],
      liveChecks: [
        {
          id: 'has-class',
          label: 'Definir class ContaBancaria:',
          check: (code) => /class\s+ContaBancaria\s*:/.test(code),
        },
        {
          id: 'has-depositar',
          label: 'Criar método def depositar(self, valor):',
          check: (code) => /def\s+depositar\s*\(\s*self\s*,/.test(code),
        },
      ],
      pythonTestScript: `
cls = locals().get("ContaBancaria")
has_cls = isinstance(cls, type)
__test_results__.append({
    "name": "Definiu a classe ContaBancaria",
    "passed": has_cls,
    "feedback": "Classe criada com sucesso!" if has_cls else "Mantenha class ContaBancaria:"
})
if has_cls:
    c = cls("João", 200)
    ok_init = getattr(c, "titular", None) == "João" and getattr(c, "saldo", None) == 200
    __test_results__.append({
        "name": "Inicializa titular e saldo corretamente",
        "passed": ok_init,
        "feedback": "Atributos self.titular e self.saldo prontos!" if ok_init else "Confira self.titular = titular e self.saldo = saldo no __init__."
    })
    has_dep = callable(getattr(c, "depositar", None))
    if has_dep:
        novo = c.depositar(75)
        ok_dep = c.saldo == 275 and novo == 275
        __test_results__.append({
            "name": "Método depositar(75) atualiza e retorna 275",
            "passed": ok_dep,
            "feedback": "Perfeito! O saldo da conta subiu para 275." if ok_dep else f"Esperava saldo 275 e retorno 275; obteve saldo={c.saldo}, retorno={novo}."
        })
    else:
        __test_results__.append({
            "name": "Possui método depositar(self, valor)",
            "passed": False,
            "feedback": "Adicione def depositar(self, valor): dentro da classe."
        })
`,
    },
  },
  {
    id: 'aula-16-heranca',
    number: 16,
    levelId: 'python-avancado',
    title: 'Herança e Polimorfismo',
    subtitle: 'Reaproveitando classes prontas para criar versões especializadas',
    durationMinutes: 8,
    conceptSummary:
      'Se você já criou a classe Funcionario e agora precisa de Gerente, não precisa copiar e colar tudo! Com Herança — class Gerente(Funcionario): — o Gerente herda todos os dados e métodos de Funcionario e pode sobrescrever apenas o que funciona diferente (Polimorfismo).',
    analogyTitle: 'Receita base de massa',
    analogyText:
      'Você tem uma receita base de "Veículo" (todo veículo tem marca e velocidade). "Carro" e "Bicicleta" herdam essa base, mas cada um personaliza como acelera. Reuso inteligente sem repetir código!',
    keyRule:
      'Coloque a classe pai entre parênteses — class Filha(Pai): — e use super().__init__(...) para reaproveitar o construtor da classe pai.',
    visualizer: 'inheritance-tree',
    exampleTitle: 'Especializando uma classe base',
    exampleCode: `class Animal:\n    def __init__(self, nome):\n        self.nome = nome\n\n    def falar(self):\n        return "..."\n\nclass Gato(Animal):\n    def falar(self):\n        return f"{self.nome} faz Miau!"\n\nmimi = Gato("Mimi")\nprint(mimi.falar())`,
    exampleLines: [
      {
        code: 'class Animal:',
        explanation: 'Classe base (pai) com o que todo animal tem em comum.',
      },
      {
        code: 'class Gato(Animal):',
        explanation: 'Gato herda __init__ de Animal automaticamente — não precisou reescrever!',
      },
      {
        code: '    def falar(self):',
        explanation: 'Sobrescreve o método falar() com o som específico do gato (Polimorfismo).',
      },
      {
        code: 'mimi = Gato("Mimi")',
        explanation: 'Cria um Gato passando o nome para o __init__ herdado de Animal.',
      },
    ],
    challenge: {
      title: 'Desafio: Funcionário e Gerente com bônus',
      instruction:
        'A classe Funcionario já possui nome, salario e bonus() que retorna 10% do salário (self.salario * 0.10). Crie a classe Gerente herdando de Funcionario e sobrescreva bonus(self) para retornar 25% do salário (self.salario * 0.25).',
      expectedSummary: 'Gerente herda de Funcionario e seu bonus() retorna self.salario * 0.25.',
      starterCode: `class Funcionario:\n    def __init__(self, nome, salario):\n        self.nome = nome\n        self.salario = salario\n\n    def bonus(self):\n        return self.salario * 0.10\n\n# Crie a classe Gerente herdando de Funcionario:\nclass Gerente(Funcionario):\n    \n\ng = Gerente("Carla", 10000)\nprint(g.nome, g.bonus())`,
      solutionCode: `class Funcionario:\n    def __init__(self, nome, salario):\n        self.nome = nome\n        self.salario = salario\n\n    def bonus(self):\n        return self.salario * 0.10\n\nclass Gerente(Funcionario):\n    def bonus(self):\n        return self.salario * 0.25\n\ng = Gerente("Carla", 10000)\nprint(g.nome, g.bonus())`,
      solutionExplanation:
        'Gerente(Funcionario) herda automaticamente __init__, nome e salario. Sobrescrever bonus(self) altera apenas o cálculo para 25%.',
      hints: [
        'Dentro de class Gerente(Funcionario):, defina def bonus(self):',
        'Dentro de bonus(self), retorne self.salario * 0.25.',
      ],
      liveChecks: [
        {
          id: 'inherits-func',
          label: 'Herdar com class Gerente(Funcionario):',
          check: (code) => /class\s+Gerente\s*\(\s*Funcionario\s*\)\s*:/.test(code),
        },
        {
          id: 'overrides-bonus',
          label: 'Sobrescrever def bonus(self):',
          check: (code) => (code.match(/def\s+bonus\s*\(\s*self\s*\)\s*:/g) || []).length >= 2,
        },
      ],
      pythonTestScript: `
F = locals().get("Funcionario")
G = locals().get("Gerente")
is_sub = isinstance(F, type) and isinstance(G, type) and issubclass(G, F)
__test_results__.append({
    "name": "Gerente herda da classe Funcionario",
    "passed": is_sub,
    "feedback": "Herança configurada perfeitamente!" if is_sub else "Defina class Gerente(Funcionario):"
})
if is_sub:
    ger = G("Carla", 10000)
    ok_attr = ger.nome == "Carla" and ger.salario == 10000
    __test_results__.append({
        "name": "Gerente herdou __init__ com nome e salario",
        "passed": ok_attr,
        "feedback": "Reaproveitamento total do construtor pai!" if ok_attr else "Não precisa reescrever __init__; basta herdar de Funcionario."
    })
    ok_bonus = abs(ger.bonus() - 2500.0) < 0.01
    __test_results__.append({
        "name": "Gerente.bonus() retorna 25% do salário (2500.0)",
        "passed": ok_bonus,
        "feedback": "Polimorfismo aplicado com sucesso!" if ok_bonus else f"Esperava 2500.0, mas retornou {ger.bonus()}."
    })
`,
    },
  },
  {
    id: 'aula-17-geradores',
    number: 17,
    levelId: 'especialista',
    title: 'Geradores e economia de memória (yield)',
    subtitle: 'Produzindo milhões de itens um por vez, sob demanda',
    durationMinutes: 9,
    conceptSummary:
      'Uma lista com 10 milhões de números ocupa gigabytes de memória de uma só vez. Um Gerador usa a palavra-chave "yield" em vez de "return": ele pausa a função, entrega UM valor de cada vez e só calcula o próximo quando você pedir (com for ou next()).',
    analogyTitle: 'Máquina de senhas do banco',
    analogyText:
      'Uma lista imprime 10.000 papeizinhos de senha antes de o banco abrir e joga tudo no balcão. Um Gerador (yield) é a máquina moderna: só imprime a senha 002 na hora em que o segundo cliente aperta o botão!',
    keyRule:
      'Sempre que uma função contém "yield", chamá-la devolve um objeto gerador preguiçoso (lazy) que produz valores sob demanda.',
    visualizer: 'generator-tickets',
    exampleTitle: 'Gerador de senhas sob demanda',
    exampleCode: `def gerar_senhas(limite):\n    for n in range(1, limite + 1):\n        yield f"A-{n:03d}"\n\nmaquina = gerar_senhas(3)\nprint(next(maquina))\nprint(next(maquina))`,
    exampleLines: [
      {
        code: 'def gerar_senhas(limite):',
        explanation: 'Parece uma função normal, mas o yield abaixo a transforma em um Gerador.',
      },
      {
        code: '        yield f"A-{n:03d}"',
        explanation: 'Entrega a senha formatada (ex: A-001) e PAUSA aqui até o próximo pedido!',
      },
      {
        code: 'maquina = gerar_senhas(3)',
        explanation: 'Cria o gerador sem gastar memória calculando tudo de uma vez.',
      },
      {
        code: 'print(next(maquina))',
        explanation: 'Puxa apenas o próximo item: A-001 na primeira chamada, A-002 na segunda.',
      },
    ],
    challenge: {
      title: 'Desafio: Gerador de números pares',
      instruction:
        'Crie uma função geradora chamada pares_ate(limite) usando yield que produza, um de cada vez, todos os números pares de 0 até limite (inclusive). Exemplo: list(pares_ate(6)) deve gerar [0, 2, 4, 6].',
      expectedSummary: 'Gerador pares_ate(6) produz 0, 2, 4, 6 usando yield.',
      starterCode: `# Crie o gerador pares_ate(limite) usando yield:\ndef pares_ate(limite):\n    \n\nfor p in pares_ate(6):\n    print(p)`,
      solutionCode: `def pares_ate(limite):\n    for n in range(0, limite + 1, 2):\n        yield n\n\nfor p in pares_ate(6):\n    print(p)`,
      solutionExplanation:
        'Usamos range(0, limite + 1, 2) (pulando de 2 em 2) e yield n para entregar cada número par sob demanda sem criar uma lista inteira em memória.',
      hints: [
        'Use um for de 0 até limite + 1 e verifique if n % 2 == 0: yield n (ou use range(0, limite + 1, 2)).',
        'Lembre-se de usar yield n em vez de return, para criar um gerador verdadeiro.',
      ],
      liveChecks: [
        {
          id: 'uses-yield',
          label: 'Usar a palavra-chave yield',
          check: (code) => /\byield\b/.test(code),
        },
        {
          id: 'has-pares-ate',
          label: 'Definir def pares_ate(limite):',
          check: (code) => /def\s+pares_ate\s*\(/.test(code),
        },
      ],
      pythonTestScript: `
import inspect
fn = locals().get("pares_ate")
is_gen = callable(fn) and inspect.isgeneratorfunction(fn)
__test_results__.append({
    "name": "pares_ate é uma função geradora (usa yield)",
    "passed": is_gen,
    "feedback": "Excelente! É um gerador real de baixo consumo de memória." if is_gen else "Use yield dentro de def pares_ate(limite): em vez de return."
})
if is_gen:
    seq1 = list(fn(6))
    __test_results__.append({
        "name": "pares_ate(6) gera [0, 2, 4, 6]",
        "passed": seq1 == [0, 2, 4, 6],
        "feedback": "Sequência exata gerada sob demanda!" if seq1 == [0, 2, 4, 6] else f"Gerou {seq1}, mas deveria gerar [0, 2, 4, 6]."
    })
    seq2 = list(fn(5))
    __test_results__.append({
        "name": "pares_ate(5) gera [0, 2, 4]",
        "passed": seq2 == [0, 2, 4],
        "feedback": "Funciona também quando o limite é ímpar!" if seq2 == [0, 2, 4] else f"Para limite=5, gerou {seq2} em vez de [0, 2, 4]."
    })
`,
    },
  },
  {
    id: 'aula-18-decoradores',
    number: 18,
    levelId: 'especialista',
    title: 'Decoradores e Closures (@decorator)',
    subtitle: 'Adicionando superpoderes a funções sem alterar o código original',
    durationMinutes: 10,
    conceptSummary:
      'Em Python, funções são objetos de primeira classe: uma função pode receber outra função como argumento e devolver uma versão turbinada dela (Closure). A sintaxe @meu_decorador acima de um def embrulha a função automaticamente — muito usada em frameworks profissionais para logs, autenticação e cache!',
    analogyTitle: 'Embrulho de presente com laço',
    analogyText:
      'O presente dentro da caixa (sua função original) continua intacto. O decorador (@embrulhar) coloca um papel bonito e um cartão ao redor dele antes e depois de entregá-lo, sem precisar desmontar o presente!',
    keyRule:
      'Um decorador recebe uma função (func), define uma função interna (wrapper) que chama func(*args, **kwargs), e retorna wrapper.',
    visualizer: 'decorator-gift',
    exampleTitle: 'Decorador que anuncia execução',
    exampleCode: `def anunciar(func):\n    def wrapper(*args, **kwargs):\n        print("Executando...")\n        return func(*args, **kwargs)\n    return wrapper\n\n@anunciar\ndef saudar(nome):\n    return f"Olá, {nome}!"\n\nprint(saudar("Mundo"))`,
    exampleLines: [
      {
        code: 'def anunciar(func):',
        explanation: 'Recebe a função original que queremos embrulhar.',
      },
      {
        code: '    def wrapper(*args, **kwargs):',
        explanation: 'Função interna que aceita qualquer argumento e adiciona o comportamento extra.',
      },
      {
        code: '        return func(*args, **kwargs)',
        explanation: 'Executa a função original e devolve exatamente o resultado dela.',
      },
      {
        code: '    return wrapper',
        explanation: 'Entrega a função já embrulhada.',
      },
      {
        code: '@anunciar',
        explanation: 'Atalho elegante do Python equivalente a: saudar = anunciar(saudar).',
      },
    ],
    challenge: {
      title: 'Desafio Final Especialista: Decorador @em_maiusculas',
      instruction:
        'Crie um decorador chamado em_maiusculas(func) que embrulhe qualquer função que retorne um texto e converta automaticamente o retorno para MAIÚSCULAS usando .upper(). Aplique @em_maiusculas na função mensagem(nome).',
      expectedSummary: 'Decorador @em_maiusculas transforma o retorno de qualquer função em MAIÚSCULAS.',
      starterCode: `def em_maiusculas(func):\n    def wrapper(*args, **kwargs):\n        # Chame func(*args, **kwargs) e retorne o texto em .upper()\n        \n    return wrapper\n\n@em_maiusculas\ndef mensagem(nome):\n    return f"parabéns, {nome}!"\n\nprint(mensagem("Especialista"))`,
      solutionCode: `def em_maiusculas(func):\n    def wrapper(*args, **kwargs):\n        resultado = func(*args, **kwargs)\n        return resultado.upper()\n    return wrapper\n\n@em_maiusculas\ndef mensagem(nome):\n    return f"parabéns, {nome}!"\n\nprint(mensagem("Especialista"))`,
      solutionExplanation:
        'Dentro do wrapper, capturamos resultado = func(*args, **kwargs) e retornamos resultado.upper(). Assim qualquer função decorada com @em_maiusculas devolve texto em caixa alta automaticamente!',
      hints: [
        'Dentro de wrapper, guarde o retorno original: resultado = func(*args, **kwargs)',
        'Na linha seguinte, retorne resultado.upper()',
      ],
      liveChecks: [
        {
          id: 'uses-at',
          label: 'Aplicar o decorador com @em_maiusculas',
          check: (code) => /@em_maiusculas/.test(code),
        },
        {
          id: 'uses-upper',
          label: 'Converter resultado com .upper()',
          check: (code) => /\.upper\s*\(\s*\)/.test(code),
        },
      ],
      pythonTestScript: `
dec = locals().get("em_maiusculas")
msg_fn = locals().get("mensagem")
ok_dec = callable(dec) and callable(msg_fn)
__test_results__.append({
    "name": "Definiu o decorador em_maiusculas e a função mensagem",
    "passed": ok_dec,
    "feedback": "Estrutura do decorador pronta!" if ok_dec else "Mantenha def em_maiusculas(func): e @em_maiusculas."
})
if ok_dec:
    r1 = msg_fn("Especialista")
    ok1 = r1 == "PARABÉNS, ESPECIALISTA!"
    __test_results__.append({
        "name": "mensagem('Especialista') retorna 'PARABÉNS, ESPECIALISTA!'",
        "passed": ok1,
        "feedback": "Incrível! O decorador transformou o texto automaticamente." if ok1 else f"Retornou {r1!r}, mas esperava 'PARABÉNS, ESPECIALISTA!'."
    })
    @dec
    def teste_extra():
        return "python completo"
    r2 = teste_extra()
    ok2 = r2 == "PYTHON COMPLETO"
    __test_results__.append({
        "name": "Funciona ao decorar qualquer outra função",
        "passed": ok2,
        "feedback": "Parabéns! Você domina decoradores e closures em Python!" if ok2 else f"Ao testar em outra função, retornou {r2!r} em vez de 'PYTHON COMPLETO'."
    })
`,
    },
  },
];
