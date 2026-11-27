export interface DeepDiveExample {
  title: string;
  scenario: string;
  code: string;
  output: string;
  explanation: string;
}

export interface DeepDiveMistake {
  wrong: string;
  right: string;
  why: string;
}

export interface LessonDeepDive {
  whyItMatters: string;
  mentalModel: string;
  extraExamples: DeepDiveExample[];
  commonMistakes: DeepDiveMistake[];
  suggestedQuestions: [string, string, string];
}

export const LESSON_DEEP_DIVES: Record<string, LessonDeepDive> = {
  'aula-01-ola-mundo': {
    whyItMatters:
      'Todo programa precisa conversar com quem está usando a tela — seja para mostrar um recibo, avisar que um pagamento deu certo ou explicar o que aconteceu em uma conta. O print() é a porta de saída do seu código: mesmo programadores experientes usam print() todos os dias para verificar o que o programa está fazendo por dentro.',
    mentalModel:
      'Quando o Python lê cada linha de cima para baixo e encontra print(...), ele olha o que está dentro dos parênteses, envia o texto para a tela e automaticamente pula para a linha seguinte. Você também pode passar vários itens separados por vírgula dentro do mesmo print().',
    extraExamples: [
      {
        title: 'Mostrando texto e números juntos',
        scenario: 'Você pode separar vários pedaços com vírgula dentro do mesmo print().',
        code: 'print("Pedido número:", 42)\nprint("Total em reais:", 89.9)',
        output: 'Pedido número: 42\nTotal em reais: 89.9',
        explanation:
          'Quando usamos vírgula dentro do print(), o Python coloca automaticamente um espaço entre cada item exibido.',
      },
      {
        title: 'Aspas simples ou duplas',
        scenario: 'No Python, tanto aspas duplas (" ") quanto simples (\' \') funcionam para textos.',
        code: 'print(\'Bom dia!\')\nprint("Ela disse: \'Python é legal!\'")',
        output: "Bom dia!\nEla disse: 'Python é legal!'",
        explanation:
          'Se a frase precisar mostrar aspas simples por dentro, envolva o texto inteiro com aspas duplas (ou vice-versa).',
      },
      {
        title: 'Criando linhas em branco e separadores',
        scenario: 'Um print() vazio pula uma linha para deixar a saída mais organizada.',
        code: 'print("=== CARDÁPIO ===")\nprint()\nprint("1. Café expresso")\nprint("2. Pão de queijo")',
        output: '=== CARDÁPIO ===\n\n1. Café expresso\n2. Pão de queijo',
        explanation:
          'Chamar print() sem nada dentro cria um respiro visual entre o título e os itens.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'Print("Olá")',
        right: 'print("Olá")',
        why: 'Python diferencia maiúsculas de minúsculas: o comando oficial é sempre todo em minúsculas.',
      },
      {
        wrong: 'print(Olá mundo)',
        right: 'print("Olá mundo")',
        why: 'Sem aspas, o Python acha que Olá e mundo são nomes de variáveis ou comandos, não texto.',
      },
    ],
    suggestedQuestions: [
      'Qual a diferença entre aspas simples e aspas duplas no print()?',
      'Como faço para imprimir duas frases na mesma linha sem quebrar?',
      'Por que o Python dá erro se eu esquecer de fechar um parêntese?',
    ],
  },

  'aula-02-variaveis': {
    whyItMatters:
      'Sem variáveis, você teria que redigitar os mesmos dados dezenas de vezes no seu código. Com variáveis, você guarda um valor uma única vez — como o nome de um cliente ou o preço de um produto — e reutiliza ou atualiza esse valor sempre que precisar.',
    mentalModel:
      'O sinal de igual (=) em Python não significa "é igual na matemática", e sim "guarde o que está à direita dentro da etiqueta à esquerda". Se você atribuir um novo valor para a mesma variável depois, o valor antigo é substituído pelo novo.',
    extraExamples: [
      {
        title: 'Atualizando o valor de uma variável',
        scenario: 'O valor guardado pode mudar conforme o programa avança.',
        code: 'pontos = 10\nprint("Início:", pontos)\npontos = pontos + 5\nprint("Depois da fase:", pontos)',
        output: 'Início: 10\nDepois da fase: 15',
        explanation:
          'O Python calcula primeiro o lado direito (10 + 5 = 15) e só depois guarda o resultado de volta em pontos.',
      },
      {
        title: 'Nomes compostos com underline (snake_case)',
        scenario: 'Variáveis não aceitam espaços no nome; o padrão do Python é usar _.',
        code: 'nome_completo = "Mariana Silva"\nano_de_ingresso = 2026\nprint(nome_completo, "-", ano_de_ingresso)',
        output: 'Mariana Silva - 2026',
        explanation:
          'Nomes claros em letras minúsculas com underline deixam o código fácil de ler como português.',
      },
      {
        title: 'Trocando valores usando outra variável',
        scenario: 'Uma variável pode ser criada usando o valor de outras variáveis.',
        code: 'preco_unitario = 12\nquantidade = 3\ntotal = preco_unitario * quantidade\nprint("Total a pagar:", total)',
        output: 'Total a pagar: 36',
        explanation:
          'Se amanhã o preco_unitario mudar para 15, o total se atualiza automaticamente sem mexer na fórmula.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'meu nome = "Ana"',
        right: 'meu_nome = "Ana"',
        why: 'Nomes de variáveis não podem ter espaços em branco nem começar com números.',
      },
      {
        wrong: '"Ana" = nome',
        right: 'nome = "Ana"',
        why: 'O nome da variável (a etiqueta) fica sempre à esquerda do sinal =, e o valor à direita.',
      },
    ],
    suggestedQuestions: [
      'Posso colocar acentos ou números no nome de uma variável?',
      'O que acontece se eu usar o mesmo nome de variável duas vezes?',
      'Me dê outro exemplo prático de variáveis no dia a dia.',
    ],
  },

  'aula-03-tipos-e-contas': {
    whyItMatters:
      'Saber a diferença entre número inteiro (int), número decimal (float) e texto (str) evita um dos erros mais frequentes da programação: tentar somar um texto com um número ou arredondar valores financeiros de forma errada.',
    mentalModel:
      'Cada valor em Python carrega uma etiqueta invisível dizendo seu tipo. Quando você usa +, *, / ou **, o Python consulta o tipo dos valores para saber se deve somar matematicamente (int/float) ou juntar textos (str). Você pode até inspecionar o tipo usando type(valor).',
    extraExamples: [
      {
        title: 'Divisão normal (/) vs divisão inteira (//) e resto (%)',
        scenario: 'Imagine dividir 10 fatias de pizza igualmente entre 3 pessoas.',
        code: 'print("Divisão exata:", 10 / 3)\nprint("Fatias inteiras por pessoa:", 10 // 3)\nprint("Fatias que sobraram:", 10 % 3)',
        output: 'Divisão exata: 3.3333333333333335\nFatias inteiras por pessoa: 3\nFatias que sobraram: 1',
        explanation:
          '// descarta as casas decimais e % (módulo) devolve exatamente o resto da divisão.',
      },
      {
        title: 'Ordem das operações com parênteses',
        scenario: 'Assim como na escola, multiplicação acontece antes da soma — use parênteses para deixar claro.',
        code: 'sem_parenteses = 10 + 5 * 2\ncom_parenteses = (10 + 5) * 2\nprint("Sem parênteses:", sem_parenteses)\nprint("Com parênteses:", com_parenteses)',
        output: 'Sem parênteses: 20\nCom parênteses: 30',
        explanation:
          'Parênteses garantem que a soma (10 + 5) aconteça antes da multiplicação por 2.',
      },
      {
        title: 'Convertendo texto em número com int() e float()',
        scenario: 'Quando um número chega como texto ("25"), podemos convertê-lo para fazer contas.',
        code: 'texto_preco = "19.50"\npreco = float(texto_preco)\nprint("Com desconto:", preco - 4.5)',
        output: 'Com desconto: 15.0',
        explanation:
          'float("19.50") transforma o texto em número decimal de verdade para liberar operações matemáticas.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'preco = 12,50',
        right: 'preco = 12.50',
        why: 'Em Python, casas decimais sempre usam ponto (.). A vírgula cria uma tupla com dois números separados!',
      },
      {
        wrong: 'print("Idade: " + 25)',
        right: 'print("Idade:", 25)',
        why: 'Não dá para usar + entre texto (str) e número (int) sem converter antes com str(25) ou usar vírgula/f-string.',
      },
    ],
    suggestedQuestions: [
      'Quando devo usar // e % na prática?',
      'Como arredondar um número float para 2 casas decimais?',
      'Por que "10" + "10" vira "1010" em vez de 20?',
    ],
  },

  'aula-04-fstrings': {
    whyItMatters:
      'Quase todo aplicativo precisa montar frases dinâmicas: "Olá, João! Seu pedido #842 chega amanhã" ou "Saldo atual: R$ 150,00". As f-strings tornam isso legível, rápido e eliminam a confusão de ficar abrindo e fechando aspas com sinais de +.',
    mentalModel:
      'Ao colocar a letra f imediatamente antes da aspa de abertura, você ativa o modo "molde inteligente". Tudo o que estiver dentro de {chaves} é avaliado pelo Python na hora — pode ser uma variável, uma conta ou até um formato numérico como :.2f.',
    extraExamples: [
      {
        title: 'Formatando dinheiro com 2 casas decimais (:.2f)',
        scenario: 'Perfeito para preços, notas fiscais e relatórios financeiros.',
        code: 'produto = "Café Especial"\npreco = 24.5\nprint(f"{produto}: R$ {preco:.2f}")',
        output: 'Café Especial: R$ 24.50',
        explanation:
          'O :.2f dentro das chaves diz ao Python: exiba este número com exatamente 2 casas depois do ponto.',
      },
      {
        title: 'Fazendo cálculos direto dentro das chaves',
        scenario: 'Você não precisa criar uma variável extra para contas rápidas.',
        code: 'camisas = 3\nvalor = 59.90\nprint(f"{camisas} camisas custam R$ {camisas * valor:.2f}")',
        output: '3 camisas custam R$ 179.70',
        explanation:
          'Qualquer expressão Python válida (como camisas * valor) funciona dentro de { }.',
      },
      {
        title: 'Transformando texto dentro da f-string',
        scenario: 'Você pode aplicar métodos como .upper() ou .title() direto na variável.',
        code: 'cliente = "lucas moura"\nprint(f"Bem-vindo(a), {cliente.title()}!")',
        output: 'Bem-vindo(a), Lucas Moura!',
        explanation:
          '.title() coloca a primeira letra de cada palavra em maiúscula automaticamente na hora de exibir.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'print("Olá, {nome}!")',
        right: 'print(f"Olá, {nome}!")',
        why: 'Sem o f antes das aspas, o Python imprime literalmente {nome} na tela em vez do conteúdo da variável.',
      },
      {
        wrong: 'print(f "Olá, {nome}")',
        right: 'print(f"Olá, {nome}")',
        why: 'Não pode haver espaço entre a letra f e as aspas.',
      },
    ],
    suggestedQuestions: [
      'O que significa o :.2f dentro de uma f-string?',
      'Como mostrar porcentagem ou separador de milhar em f-strings?',
      'Como faço para exibir chaves literais { } dentro de uma f-string?',
    ],
  },

  'aula-05-condicionais': {
    whyItMatters:
      'Sem decisões (if/elif/else), todo programa faria sempre a mesma coisa do início ao fim. É com condicionais que um caixa eletrônico verifica se há saldo, um site checa sua senha e um aplicativo dá frete grátis acima de um valor.',
    mentalModel:
      'O Python testa as condições de cima para baixo, uma por uma. Assim que encontra a PRIMEIRA condição verdadeira (True), executa apenas o bloco recuado daquela condição e pula todo o restante (os outros elif e o else). O else só roda se nenhuma anterior for verdadeira.',
    extraExamples: [
      {
        title: 'Classificando notas escolares em faixas',
        scenario: 'Usando if, elif e else para dar feedback diferente por faixa de nota.',
        code: 'nota = 7.5\nif nota >= 9:\n    print("Excelente!")\nelif nota >= 7:\n    print("Aprovado!")\nelif nota >= 5:\n    print("Recuperação")\nelse:\n    print("Reprovado")',
        output: 'Aprovado!',
        explanation:
          'Como 7.5 não é >= 9, o Python testa o próximo elif (7.5 >= 7), que é True, exibe "Aprovado!" e ignora os demais.',
      },
      {
        title: 'Calculando frete grátis',
        scenario: 'Alterando uma variável dependendo de uma condição.',
        code: 'valor_compra = 180\nif valor_compra >= 150:\n    frete = 0\nelse:\n    frete = 20\nprint(f"Total com frete: R$ {valor_compra + frete}")',
        output: 'Total com frete: R$ 180',
        explanation:
          'A linha final de print() não está recuada, então ela sempre executa depois que o if/else termina.',
      },
      {
        title: 'Comparando igualdade (==) e diferença (!=)',
        scenario: 'Verificando se um cupom de desconto digitado está correto.',
        code: 'cupom = "BEMVINDO10"\nif cupom == "BEMVINDO10":\n    print("Desconto de 10% aplicado!")\nelse:\n    print("Cupom inválido.")',
        output: 'Desconto de 10% aplicado!',
        explanation:
          'Lembre-se: um = guarda valor; dois == perguntam se os dois lados são iguais.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'if idade = 18:\n    print("Dezoito")',
        right: 'if idade == 18:\n    print("Dezoito")',
        why: 'Em comparações sempre usamos == (dois sinais de igual). Um único = serve apenas para atribuir valor.',
      },
      {
        wrong: 'if idade >= 18\nprint("Maior")',
        right: 'if idade >= 18:\n    print("Maior")',
        why: 'Faltaram os dois-pontos (:) no final do if e os 4 espaços de recuo na linha seguinte.',
      },
    ],
    suggestedQuestions: [
      'Qual a diferença entre usar vários if seguidos vs usar if + elif?',
      'Posso colocar um if dentro de outro if?',
      'Por que a indentação (4 espaços) é tão importante no Python?',
    ],
  },

  'aula-06-logica-booleana': {
    whyItMatters:
      'Na vida real, decisões raramente dependem de uma única regra. Para aprovar um empréstimo, liberar um desconto ou permitir embarque, combinamos múltiplas condições: "tem ingresso E é maior de idade" ou "é estudante OU é idoso".',
    mentalModel:
      'Pense nos três conectores como filtros lógicos: "and" exige que TODOS os lados sejam True; "or" fica satisfeito se PELO MENOS UM lado for True; "not" simplesmente vira a chave para o oposto (True vira False e vice-versa).',
    extraExamples: [
      {
        title: 'Meia-entrada com or',
        scenario: 'Basta atender a um dos critérios para pagar meia.',
        code: 'estudante = False\nidade = 65\npaga_meia = estudante or idade >= 60\nprint("Tem direito a meia-entrada?", paga_meia)',
        output: 'Tem direito a meia-entrada? True',
        explanation:
          'Mesmo estudante sendo False, idade >= 60 é True, então o resultado do or é True.',
      },
      {
        title: 'Invertendo uma condição com not',
        scenario: 'Lendo regras como frases naturais em português.',
        code: 'esta_chovendo = False\nif not esta_chovendo:\n    print("Ótimo dia para caminhar!")',
        output: 'Ótimo dia para caminhar!',
        explanation:
          'not False vira True — muito mais claro de ler do que escrever esta_chovendo == False.',
      },
      {
        title: 'Combinando and e or com parênteses',
        scenario: 'Em regras compostas, parênteses evitam qualquer dúvida sobre qual teste roda primeiro.',
        code: 'tem_conta = True\ncupom_vip = False\ntotal = 250\nif tem_conta and (cupom_vip or total >= 200):\n    print("Brinde liberado!")',
        output: 'Brinde liberado!',
        explanation:
          'O Python resolve primeiro (cupom_vip or total >= 200) → True, e depois True and True → True.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'if dia == "sábado" or "domingo":',
        right: 'if dia == "sábado" or dia == "domingo":',
        why: 'Você precisa repetir a comparação nos dois lados do or (ou usar dia in ["sábado", "domingo"]).',
      },
      {
        wrong: 'ativo = true',
        right: 'ativo = True',
        why: 'Em Python, True e False sempre começam com a primeira letra maiúscula.',
      },
    ],
    suggestedQuestions: [
      'Em uma expressão com and e or juntos, qual o Python avalia primeiro?',
      'Como funciona o atalho "18 <= idade <= 65" em Python?',
      'Pode me dar mais exemplos usando not de um jeito natural?',
    ],
  },

  'aula-07-loop-for': {
    whyItMatters:
      'Computadores brilham quando precisam repetir tarefas mil vezes sem errar: enviar um e-mail para cada cliente, somar todos os lançamentos do mês ou gerar uma tabuada inteira em milissegundos.',
    mentalModel:
      'No "for item in sequencia:", o Python pega o primeiro elemento da sequência, guarda temporariamente na variável item, executa o bloco recuado e volta ao topo para pegar o próximo elemento — até acabar a sequência. No range(inicio, fim), o número de fim NUNCA entra na conta.',
    extraExamples: [
      {
        title: 'Entendendo os 3 jeitos de usar range()',
        scenario: 'Você pode escolher só a quantidade, início/fim ou até o tamanho do passo.',
        code: 'print("Contando de 0 a 3:", list(range(4)))\nprint("De 1 a 5:", list(range(1, 6)))\nprint("Pares de 0 a 10:", list(range(0, 11, 2)))',
        output: 'Contando de 0 a 3: [0, 1, 2, 3]\nDe 1 a 5: [1, 2, 3, 4, 5]\nPares de 0 a 10: [0, 2, 4, 6, 8, 10]',
        explanation:
          'O terceiro número em range(0, 11, 2) é o passo: pula de 2 em 2.',
      },
      {
        title: 'Percorrendo cada letra de uma palavra',
        scenario: 'Strings também são sequências — o for percorre caractere por caractere.',
        code: 'palavra = "Python"\nfor letra in palavra:\n    print("Letra:", letra)',
        output: 'Letra: P\nLetra: y\nLetra: t\nLetra: h\nLetra: o\nLetra: n',
        explanation:
          'Em cada volta do laço, a variável letra recebe automaticamente a próxima letra da palavra.',
      },
      {
        title: 'Contagem regressiva de foguete',
        scenario: 'Com passo negativo (-1), o range() conta de trás para frente.',
        code: 'for seg in range(5, 0, -1):\n    print(f"{seg}...")\nprint("Decolar!")',
        output: '5...\n4...\n3...\n2...\n1...\nDecolar!',
        explanation:
          'Começa no 5, para antes do 0 (no 1) e diminui 1 a cada volta.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'for i in range(1, 10): # achando que inclui o 10',
        right: 'for i in range(1, 11):',
        why: 'O segundo número do range() é exclusivo — para incluir o 10, passe 11.',
      },
      {
        wrong: 'for i in range(5):\n    soma = 0\n    soma += i',
        right: 'soma = 0\nfor i in range(5):\n    soma += i',
        why: 'Se você criar soma = 0 DENTRO do for, ela é zerada em toda volta! Inicialize acumuladores sempre ANTES do loop.',
      },
    ],
    suggestedQuestions: [
      'Por que o último número do range(1, 10) não aparece?',
      'Qual a diferença entre for e while? Quando escolher cada um?',
      'Como faço para parar um for no meio usando break?',
    ],
  },

  'aula-08-loop-while': {
    whyItMatters:
      'Nem sempre sabemos antes quantas voltas uma tarefa vai levar: "continue pedindo a senha até o usuário acertar", "continue treinando até atingir 95% de precisão" ou "continue economizando até bater a meta". Para isso existe o while.',
    mentalModel:
      'Antes de CADA volta, o Python olha a condição do while. Se for True, executa o bloco inteiro e volta ao topo para testar de novo. Assim que a condição virar False, o loop termina e o programa segue para as linhas de baixo.',
    extraExamples: [
      {
        title: 'Simulando bateria descarregando',
        scenario: 'O celular continua ligado enquanto a bateria for maior que 0.',
        code: 'bateria = 100\nhoras = 0\nwhile bateria > 0:\n    bateria -= 25\n    horas += 1\n    print(f"Hora {horas}: bateria em {bateria}%")',
        output: 'Hora 1: bateria em 75%\nHora 2: bateria em 50%\nHora 3: bateria em 25%\nHora 4: bateria em 0%',
        explanation:
          'Como bateria diminui em toda volta, temos certeza de que bateria > 0 vai virar False após 4 voltas.',
      },
      {
        title: 'Interrompendo cedo com break',
        scenario: 'Podemos sair do loop imediatamente se encontrarmos o que procurávamos.',
        code: 'tentativa = 1\nwhile tentativa <= 5:\n    print("Tentativa", tentativa)\n    if tentativa == 3:\n        print("Conectado! Encerrando.")\n        break\n    tentativa += 1',
        output: 'Tentativa 1\nTentativa 2\nTentativa 3\nConectado! Encerrando.',
        explanation:
          'O comando break encerra o loop imediatamente, sem precisar rodar as tentativas 4 e 5.',
      },
      {
        title: 'Dobrando um valor até ultrapassar 100',
        scenario: 'Perfeito quando você não sabe de cabeça quantos passos serão necessários.',
        code: 'valor = 3\npassos = 0\nwhile valor <= 100:\n    valor *= 2\n    passos += 1\nprint(f"Chegou em {valor} após {passos} passos")',
        output: 'Chegou em 192 após 6 passos',
        explanation:
          '3 → 6 → 12 → 24 → 48 → 96 → 192. O while descobre sozinho que foram 6 passos.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'x = 1\nwhile x <= 5:\n    print(x) # esqueceu de aumentar x!',
        right: 'x = 1\nwhile x <= 5:\n    print(x)\n    x += 1',
        why: 'Sem atualizar a variável usada na condição, o teste continua True para sempre (loop infinito).',
      },
      {
        wrong: 'while saldo == 200: # querendo rodar até chegar em 200',
        right: 'while saldo < 200:',
        why: 'O while significa "ENQUANTO for verdade", não "ATÉ que seja verdade".',
      },
    ],
    suggestedQuestions: [
      'O que é um loop infinito e como evitar cair nele?',
      'Qual a diferença entre break e continue dentro de um while?',
      'Quando vale mais a pena usar while em vez de for?',
    ],
  },

  'aula-09-listas': {
    whyItMatters:
      'Em vez de criar musica1, musica2, musica3... musica500, uma única lista guarda quantos itens você quiser em ordem — permitindo adicionar, remover, ordenar, buscar e percorrer tudo facilmente.',
    mentalModel:
      'Imagine uma fila de caixas numeradas começando no 0. O primeiro elemento é lista[0], o segundo é lista[1], e o último pode ser acessado pelo atalho lista[-1] (contando de trás para frente!).',
    extraExamples: [
      {
        title: 'Índices negativos e fatiamento (slicing)',
        scenario: 'Pegando o último item ou apenas um pedaço da lista.',
        code: 'dias = ["seg", "ter", "qua", "qui", "sex"]\nprint("Último dia:", dias[-1])\nprint("Meio da semana:", dias[1:4])',
        output: "Último dia: sex\nMeio da semana: ['ter', 'qua', 'qui']",
        explanation:
          'dias[-1] sempre traz o último item, e dias[1:4] recorta do índice 1 até antes do índice 4.',
      },
      {
        title: 'Adicionando, removendo e ordenando',
        scenario: 'Operações mais comuns no dia a dia com listas.',
        code: 'tarefas = ["estudar", "correr"]\ntarefas.append("cozinhar")\ntarefas.remove("correr")\ntarefas.sort()\nprint(tarefas)',
        output: "['cozinhar', 'estudar']",
        explanation:
          '.append() adiciona no fim, .remove() tira pelo nome e .sort() coloca em ordem alfabética ou crescente.',
      },
      {
        title: 'Percorrendo uma lista com for e verificando com in',
        scenario: 'Checando se um item existe e exibindo a lista formatada.',
        code: 'frutas = ["maçã", "manga", "uva"]\nif "manga" in frutas:\n    print("Tem manga na cesta!")\nfor f in frutas:\n    print("-", f)',
        output: 'Tem manga na cesta!\n- maçã\n- manga\n- uva',
        explanation:
          'O operador in verifica rapidamente se um item está na lista, e o for visita cada elemento sem precisar de índices.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'itens = ["a", "b", "c"]\nprint(itens[3])',
        right: 'itens = ["a", "b", "c"]\nprint(itens[2]) # ou itens[-1]',
        why: 'Uma lista de 3 itens tem índices 0, 1 e 2. Pedir o índice 3 gera IndexError.',
      },
      {
        wrong: 'lista = lista.append("novo")',
        right: 'lista.append("novo")',
        why: '.append() modifica a lista original e devolve None! Nunca atribua o retorno de .append() de volta à variável.',
      },
    ],
    suggestedQuestions: [
      'Como funciona o fatiamento lista[inicio:fim] passo a passo?',
      'Qual a diferença entre .remove(), .pop() e del em listas?',
      'Como descobrir a posição (índice) de um item dentro de uma lista?',
    ],
  },

  'aula-10-dicionarios': {
    whyItMatters:
      'Quase todos os dados da internet (APIs, bancos de dados, cadastros de usuários, carrinhos de compra) trafegam no formato chave → valor (JSON), que em Python é exatamente um dicionário (dict).',
    mentalModel:
      'Se a lista busca itens por número de posição (0, 1, 2), o dicionário busca por um NOME único chamado chave. Você abre { }, escreve "chave": valor, e depois acessa ou atualiza usando meu_dict["chave"].',
    extraExamples: [
      {
        title: 'Leitura segura com .get()',
        scenario: 'Quando uma chave pode não existir, .get() evita que o programa trave com KeyError.',
        code: 'usuario = {"nome": "Carla", "plano": "Pro"}\nprint(usuario.get("nome"))\nprint(usuario.get("telefone", "Não informado"))',
        output: 'Carla\nNão informado',
        explanation:
          'Se "telefone" não existir, .get() devolve o valor padrão ("Não informado") em vez de dar erro.',
      },
      {
        title: 'Adicionando e atualizando chaves',
        scenario: 'Dicionários crescem dinamicamente só atribuindo a uma nova chave.',
        code: 'produto = {"nome": "Teclado", "preco": 150}\nproduto["preco"] = 129.90\nproduto["em_estoque"] = True\nprint(produto)',
        output: "{'nome': 'Teclado', 'preco': 129.9, 'em_estoque': True}",
        explanation:
          'Se a chave já existe ("preco"), ela é atualizada; se não existe ("em_estoque"), é criada na hora.',
      },
      {
        title: 'Percorrendo chaves e valores com .items()',
        scenario: 'Exibindo todas as informações de uma ficha de forma limpa.',
        code: 'carro = {"marca": "Fiat", "modelo": "Pulse", "ano": 2025}\nfor chave, valor in carro.items():\n    print(f"{chave}: {valor}")',
        output: 'marca: Fiat\nmodelo: Pulse\nano: 2025',
        explanation:
          '.items() entrega cada par (chave, valor) junto a cada volta do for.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'pessoa = {nome: "Ana"}',
        right: 'pessoa = {"nome": "Ana"}',
        why: 'Chaves de texto precisam estar entre aspas, senão o Python procura uma variável chamada nome.',
      },
      {
        wrong: 'pessoa[0]',
        right: 'pessoa["nome"]',
        why: 'Dicionários não são acessados por posição numérica (0, 1, 2), e sim pelo nome exato da chave.',
      },
    ],
    suggestedQuestions: [
      'Quando devo usar lista e quando devo usar dicionário?',
      'Posso guardar uma lista dentro de um dicionário (ou dicionários dentro de uma lista)?',
      'Como remover uma chave de um dicionário com segurança?',
    ],
  },

  'aula-11-funcoes': {
    whyItMatters:
      'Funções permitem dividir um problema grande em peças pequenas, testáveis e reutilizáveis. Em vez de copiar e colar a mesma lógica em 10 lugares diferentes, você escreve uma função uma vez e chama pelo nome sempre que precisar.',
    mentalModel:
      'Definir uma função com def apenas "ensina a receita" ao Python — nada executa ainda. O código dentro da função só roda quando você a chama pelo nome com parênteses. O return devolve o resultado para quem chamou e encerra a função naquela linha.',
    extraExamples: [
      {
        title: 'Parâmetros com valor padrão (default)',
        scenario: 'Deixe um argumento opcional definindo um valor padrão na assinatura.',
        code: 'def saudar(nome, periodo="dia"):\n    return f"Bom {periodo}, {nome}!"\n\nprint(saudar("Lia"))\nprint(saudar("Lia", "tarde"))',
        output: 'Bom dia, Lia!\nBom tarde, Lia!',
        explanation:
          'Se quem chama não passar o segundo valor, o Python usa automaticamente "dia".',
      },
      {
        title: 'print() vs return dentro da função',
        scenario: 'return devolve o valor para continuar fazendo contas; print() só mostra na tela.',
        code: 'def calcular_area(largura, altura):\n    return largura * altura\n\nsala = calcular_area(4, 5)\nquarto = calcular_area(3, 4)\nprint("Área total:", sala + quarto, "m²")',
        output: 'Área total: 32 m²',
        explanation:
          'Como a função usa return, conseguimos guardar sala e quarto em variáveis e somar os dois resultados.',
      },
      {
        title: 'Retornando múltiplos valores',
        scenario: 'Em Python, uma função pode devolver dois ou mais resultados de uma vez.',
        code: 'def resumo(numeros):\n    return min(numeros), max(numeros)\n\nmenor, maior = resumo([12, 4, 29, 8])\nprint(f"Menor: {menor} | Maior: {maior}")',
        output: 'Menor: 4 | Maior: 29',
        explanation:
          'O Python empacota os dois valores numa tupla e desempacota direto nas variáveis menor e maior.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'def somar(a, b):\n    print(a + b)\nresultado = somar(2, 3) + 10',
        right: 'def somar(a, b):\n    return a + b\nresultado = somar(2, 3) + 10',
        why: 'Uma função sem return devolve None, e tentar somar None + 10 causa TypeError.',
      },
      {
        wrong: 'def dobro(x):\n    return x * 2\n    print("Nunca aparece")',
        right: 'def dobro(x):\n    print("Calculando...")\n    return x * 2',
        why: 'Assim que o Python executa return, ele sai da função imediatamente — qualquer linha abaixo é ignorada.',
      },
    ],
    suggestedQuestions: [
      'Qual é a diferença exata entre parâmetro e argumento?',
      'O que é escopo de variável dentro e fora de uma função?',
      'Por que devo preferir return em vez de print dentro das minhas funções?',
    ],
  },

  'aula-12-try-except': {
    whyItMatters:
      'No mundo real, usuários digitam letras onde deveria haver números, arquivos podem sumir e a internet pode oscilar. O bloco try/except impede que o programa inteiro quebre e permite responder com uma mensagem útil e segura.',
    mentalModel:
      'O Python tenta executar o bloco try normalmente. Se tudo der certo, o except é completamente ignorado. Se ocorrer exatamente o erro listado no except, o Python interrompe o try naquele ponto e salta direto para o except.',
    extraExamples: [
      {
        title: 'Capturando conversão inválida (ValueError)',
        scenario: 'Protegendo a conversão de texto digitado pelo usuário para número.',
        code: 'def ler_idade(texto):\n    try:\n        return int(texto)\n    except ValueError:\n        return "Por favor, digite apenas números."\n\nprint(ler_idade("28"))\nprint(ler_idade("vinte"))',
        output: '28\nPor favor, digite apenas números.',
        explanation:
          'int("vinte") dispara ValueError, que é capturado com elegância sem travar o programa.',
      },
      {
        title: 'Tratando mais de um tipo de erro',
        scenario: 'Você pode ter múltiplos blocos except para responder diferente a cada problema.',
        code: 'def pegar_item(lista, texto_indice):\n    try:\n        idx = int(texto_indice)\n        return lista[idx]\n    except ValueError:\n        return "Índice precisa ser número"\n    except IndexError:\n        return "Essa posição não existe na lista"\n\nprint(pegar_item(["a", "b"], "5"))',
        output: 'Essa posição não existe na lista',
        explanation:
          'Cada tipo de erro recebe um tratamento claro e específico.',
      },
      {
        title: 'Usando else e finally',
        scenario: 'finally sempre executa no final — com erro ou sem erro.',
        code: 'try:\n    resultado = 100 / 4\nexcept ZeroDivisionError:\n    print("Não divide por zero")\nelse:\n    print("Deu certo:", resultado)\nfinally:\n    print("Operação encerrada.")',
        output: 'Deu certo: 25.0\nOperação encerrada.',
        explanation:
          'else roda apenas quando o try não teve erro; finally roda sempre (muito usado para fechar arquivos e conexões).',
      },
    ],
    commonMistakes: [
      {
        wrong: 'try:\n    codigo()\nexcept:\n    pass',
        right: 'try:\n    codigo()\nexcept ValueError:\n    print("Valor inválido")',
        why: 'Um except vazio com pass esconde qualquer bug real do seu código — sempre especifique o tipo de erro esperado.',
      },
      {
        wrong: 'Colocar o programa inteiro dentro de um único try gigante',
        right: 'Envolver apenas as 1 ou 2 linhas arriscadas no try',
        why: 'Mantendo o bloco try curto, você sabe exatamente qual operação falhou.',
      },
    ],
    suggestedQuestions: [
      'Quais são os erros mais comuns para capturar no except em Python?',
      'Como eu acesso a mensagem original do erro usando "except ValueError as erro:"?',
      'Quando devo usar raise para lançar um erro de propósito?',
    ],
  },

  'aula-13-list-comprehension': {
    whyItMatters:
      'List Comprehensions são uma das marcas registradas do Python profissional. Elas transformam 4 ou 5 linhas repetitivas de loop + .append() em uma única expressão limpa, legível e até mais rápida de executar.',
    mentalModel:
      'Leia sempre da esquerda para a direita como uma frase: [O QUE GUARDAR   for ITEM in COLEÇÃO   if CONDIÇÃO]. Primeiro o Python percorre a coleção, testa o filtro (se houver) e aplica a transformação em cada item aprovado.',
    extraExamples: [
      {
        title: 'Transformando todos os itens (sem filtro)',
        scenario: 'Limpando espaços extras e padronizando nomes de uma lista.',
        code: 'brutos = [" ana ", "PEDRO", "  bia"]\nlimpos = [nome.strip().title() for nome in brutos]\nprint(limpos)',
        output: "['Ana', 'Pedro', 'Bia']",
        explanation:
          'Cada nome passa por .strip() (remove espaços nas pontas) e .title() (primeira letra maiúscula).',
      },
      {
        title: 'Filtrando apenas o que interessa (com if)',
        scenario: 'Selecionando somente palavras com mais de 4 letras.',
        code: 'palavras = ["sol", "python", "café", "código", "mar"]\nlongas = [p for p in palavras if len(p) > 4]\nprint(longas)',
        output: "['python', 'código']",
        explanation:
          'O if no final decide quais elementos entram na nova lista.',
      },
      {
        title: 'Bônus: Dict Comprehension (mesma ideia para dicionários!)',
        scenario: 'Criando um dicionário de quadrados em uma única linha.',
        code: 'quadrados = {n: n ** 2 for n in range(1, 5)}\nprint(quadrados)',
        output: '{1: 1, 2: 4, 3: 9, 4: 16}',
        explanation:
          'Trocando [ ] por {chave: valor}, a mesma técnica cria dicionários super expressivos.',
      },
    ],
    commonMistakes: [
      {
        wrong: '[if x > 5 x * 2 for x in nums]',
        right: '[x * 2 for x in nums if x > 5]',
        why: 'Quando o if serve apenas para filtrar itens, ele sempre vai no FINAL da compreensão.',
      },
      {
        wrong: 'Escrever uma list comprehension com 3 loops aninhados impossível de ler',
        right: 'Usar for tradicional quando a lógica for longa ou complexa',
        why: 'List comprehension existe para aumentar a clareza — se ficar difícil de ler em voz alta, prefira um for normal.',
      },
    ],
    suggestedQuestions: [
      'Como colocar um if/else (ternário) dentro de uma List Comprehension?',
      'List Comprehension é mais rápida que um loop for tradicional?',
      'Pode me mostrar um exemplo transformando um loop for passo a passo em List Comprehension?',
    ],
  },

  'aula-14-args-kwargs-lambda': {
    whyItMatters:
      'Bibliotecas famosas do Python (como Django, FastAPI e pandas) usam *args, **kwargs e lambda o tempo todo para criar APIs flexíveis e ordenações personalizadas sem precisar escrever dezenas de funções pequenas.',
    mentalModel:
      '*args junta qualquer quantidade de argumentos posicionais em uma tupla (1, 2, 3). **kwargs junta argumentos nomeados (cor="azul", tamanho="M") em um dicionário. Já lambda cria uma função descartável de uma linha: lambda entrada: saida.',
    extraExamples: [
      {
        title: 'Usando **kwargs para configurações opcionais',
        scenario: 'Montando um resumo com qualquer campo extra informado pelo usuário.',
        code: 'def criar_perfil(nome, **detalhes):\n    print("Nome:", nome)\n    for chave, valor in detalhes.items():\n        print(f"  - {chave}: {valor}")\n\ncriar_perfil("Marina", cidade="BH", linguagem="Python")',
        output: 'Nome: Marina\n  - cidade: BH\n  - linguagem: Python',
        explanation:
          'Todos os argumentos nomeados extras chegam automaticamente dentro do dicionário detalhes.',
      },
      {
        title: 'Ordenando dicionários com lambda + sorted()',
        scenario: 'O uso nº 1 de lambda no dia a dia: dizer qual campo usar para ordenar.',
        code: 'produtos = [\n    {"nome": "Mouse", "preco": 80},\n    {"nome": "Monitor", "preco": 900},\n    {"nome": "Cabo", "preco": 25},\n]\nordenados = sorted(produtos, key=lambda item: item["preco"])\nfor p in ordenados:\n    print(p["nome"], "-> R$", p["preco"])',
        output: 'Cabo -> R$ 25\nMouse -> R$ 80\nMonitor -> R$ 900',
        explanation:
          'key=lambda item: item["preco"] ensina o sorted() a olhar o preço de cada produto na hora de ordenar.',
      },
      {
        title: 'Desempacotando uma lista para chamar uma função',
        scenario: 'O asterisco * também funciona ao contrário na chamada da função!',
        code: 'def somar_tudo(*valores):\n    return sum(valores)\n\nminhas_notas = [8, 9, 10]\nprint("Total:", somar_tudo(*minhas_notas))',
        output: 'Total: 27',
        explanation:
          'Colocar *minhas_notas "abre" a lista e envia 8, 9 e 10 como argumentos separados.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'dobrar = lambda x: x * 2 # salvar lambda em variável',
        right: 'def dobrar(x):\n    return x * 2',
        why: 'Pelo guia PEP 8, se a função vai ter nome para ser reutilizada, use def. Reserve lambda para usos rápidos como sorted(..., key=lambda ...).',
      },
      {
        wrong: 'def f(**kwargs, *args):',
        right: 'def f(*args, **kwargs):',
        why: 'A ordem obrigatória em Python é sempre: parâmetros normais, depois *args, depois **kwargs.',
      },
    ],
    suggestedQuestions: [
      'Qual a diferença entre *args (um asterisco) e **kwargs (dois asteriscos)?',
      'O nome precisa ser obrigatoriamente args e kwargs?',
      'Me dê mais dois exemplos práticos de lambda com sorted() ou max().',
    ],
  },

  'aula-15-poo-classes': {
    whyItMatters:
      'Quando um sistema cresce (clientes, pedidos, contas bancárias, personagens de um jogo), fica bagunçado espalhar dados em vários dicionários e funções soltas. Classes agrupam os dados (atributos) e as ações (métodos) no mesmo lugar.',
    mentalModel:
      'A classe é a planta arquitetônica. Quando você escreve conta = ContaBancaria("Ana", 100), o Python constrói um objeto real na memória e chama __init__ automaticamente. O parâmetro self representa "este objeto específico que está agindo agora".',
    extraExamples: [
      {
        title: 'Deixando o print() do objeto bonito com __str__',
        scenario: 'Sem __str__, imprimir um objeto mostra um código estranho de memória.',
        code: 'class Produto:\n    def __init__(self, nome, preco):\n        self.nome = nome\n        self.preco = preco\n\n    def __str__(self):\n        return f"{self.nome} (R$ {self.preco:.2f})"\n\nitem = Produto("Livro de Python", 69.9)\nprint(item)',
        output: 'Livro de Python (R$ 69.90)',
        explanation:
          'O método especial __str__ ensina ao Python como transformar seu objeto em texto legível quando alguém faz print(item).',
      },
      {
        title: 'Protegendo regras de negócio dentro de métodos',
        scenario: 'Um método sacar() pode impedir que o saldo fique negativo.',
        code: 'class Carteira:\n    def __init__(self, saldo):\n        self.saldo = saldo\n\n    def gastar(self, valor):\n        if valor > self.saldo:\n            return "Saldo insuficiente"\n        self.saldo -= valor\n        return f"Restam R$ {self.saldo}"\n\nc = Carteira(100)\nprint(c.gastar(40))\nprint(c.gastar(90))',
        output: 'Restam R$ 60\nSaldo insuficiente',
        explanation:
          'Encapsular a regra dentro do método garante que o saldo nunca seja alterado de forma inválida.',
      },
      {
        title: 'Atributo compartilhado da classe vs atributo do objeto',
        scenario: 'Todas as instâncias podem compartilhar uma constante comum.',
        code: 'class Pedido:\n    moeda = "BRL"\n    def __init__(self, valor):\n        self.valor = valor\n\np1 = Pedido(50)\np2 = Pedido(120)\nprint(p1.moeda, p1.valor, "|", p2.moeda, p2.valor)',
        output: 'BRL 50 | BRL 120',
        explanation:
          'moeda pertence à classe (igual para todos), enquanto self.valor é único de cada pedido.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'def depositar(valor):\n    self.saldo += valor',
        right: 'def depositar(self, valor):\n    self.saldo += valor',
        why: 'Todo método normal de instância precisa receber self como primeiro parâmetro (mesmo que você não passe self na hora de chamar).',
      },
      {
        wrong: 'def _init_(self, nome): # só 1 underline',
        right: 'def __init__(self, nome): # 2 underlines de cada lado',
        why: 'O construtor do Python usa dois underlines antes e dois depois (__init__).',
      },
    ],
    suggestedQuestions: [
      'Ainda acho self confuso — pode explicar com outra analogia?',
      'Quando vale a pena criar uma classe em vez de usar só dicionários e funções?',
      'O que são métodos dunder como __init__ e __str__?',
    ],
  },

  'aula-16-heranca': {
    whyItMatters:
      'Herança evita duplicação de código em sistemas complexos: se Funcionario, Gerente e Estagiario compartilham nome, salário e crachá, você escreve isso uma vez na classe base e só personaliza o que muda em cada especialidade.',
    mentalModel:
      'Quando uma classe filha faz class Gerente(Funcionario):, ela herda automaticamente todos os métodos do pai. Se ela definir um método com o mesmo nome (sobrescrita), a versão da filha vence. E se quiser aproveitar a lógica do pai e só acrescentar algo, usa super().',
    extraExamples: [
      {
        title: 'Estendendo o __init__ com super()',
        scenario: 'O Gerente tem tudo do Funcionário, mais o nome do departamento.',
        code: 'class Funcionario:\n    def __init__(self, nome, salario):\n        self.nome = nome\n        self.salario = salario\n\nclass Gerente(Funcionario):\n    def __init__(self, nome, salario, area):\n        super().__init__(nome, salario)\n        self.area = area\n\ng = Gerente("Renata", 12000, "Engenharia")\nprint(g.nome, "-", g.area)',
        output: 'Renata - Engenharia',
        explanation:
          'super().__init__(nome, salario) reaproveita a inicialização do pai sem copiar código.',
      },
      {
        title: 'Polimorfismo na prática',
        scenario: 'Tratar objetos diferentes do mesmo jeito porque todos têm o método falar().',
        code: 'class Cachorro:\n    def falar(self):\n        return "Au au!"\n\nclass Gato:\n    def falar(self):\n        return "Miau!"\n\nfor animal in [Cachorro(), Gato()]:\n    print(animal.falar())',
        output: 'Au au!\nMiau!',
        explanation:
          'Polimorfismo significa "várias formas": o mesmo loop chama .falar() e cada objeto responde do seu jeito.',
      },
      {
        title: 'Verificando parentesco com isinstance()',
        scenario: 'Checando se um objeto pertence a uma classe ou herda dela.',
        code: 'class Veiculo:\n    pass\n\nclass Moto(Veiculo):\n    pass\n\nm = Moto()\nprint("É Moto?", isinstance(m, Moto))\nprint("É Veiculo?", isinstance(m, Veiculo))',
        output: 'É Moto? True\nÉ Veiculo? True',
        explanation:
          'Como Moto herda de Veiculo, toda Moto também é considerada um Veiculo.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'class Gerente:\n    # esqueceu de colocar (Funcionario)',
        right: 'class Gerente(Funcionario):',
        why: 'Sem o nome da classe pai entre parênteses, a classe não herda nada.',
      },
      {
        wrong: 'Criar 5 níveis de herança só para compartilhar 1 função pequena',
        right: 'Manter hierarquias rasas (1 ou 2 níveis) e preferir composição quando fizer mais sentido',
        why: 'Herança faz sentido quando existe relação clara de "é um tipo de" (Gerente é um Funcionário).',
      },
    ],
    suggestedQuestions: [
      'Para que exatamente serve a função super()?',
      'O que é polimorfismo explicado de forma bem simples?',
      'Qual a diferença entre herança e composição?',
    ],
  },

  'aula-17-geradores': {
    whyItMatters:
      'Imagine ler um arquivo de log de 5 GB ou processar 10 milhões de linhas de uma planilha. Guardar tudo numa lista de uma vez pode travar a memória do computador. Geradores processam um item de cada vez usando quase zero memória.',
    mentalModel:
      'Uma função comum com return entrega tudo e morre. Uma função com yield pausa no exato lugar onde parou, guarda suas variáveis locais congeladas e entrega um valor. Quando alguém chama next() ou o for pede o próximo item, ela acorda e continua da linha seguinte!',
    extraExamples: [
      {
        title: 'Expressão geradora (parênteses em vez de colchetes)',
        scenario: 'A mesma sintaxe de List Comprehension, mas sob demanda e sem gastar memória.',
        code: 'quadrados = (n * n for n in range(1, 6))\nprint("Primeiro:", next(quadrados))\nprint("Segundo:", next(quadrados))\nprint("Restante:", list(quadrados))',
        output: 'Primeiro: 1\nSegundo: 4\nRestante: [9, 16, 25]',
        explanation:
          'Note que depois que 1 e 4 foram consumidos por next(), o restante começa no 9 — geradores só andam para frente!',
      },
      {
        title: 'Sequência infinita segura sob demanda',
        scenario: 'Uma lista infinita travaria o PC; um gerador infinito é totalmente seguro.',
        code: 'def gerador_ids():\n    atual = 1001\n    while True:\n        yield f"ID-{atual}"\n        atual += 1\n\nficha = gerador_ids()\nfor _ in range(3):\n    print(next(ficha))',
        output: 'ID-1001\nID-1002\nID-1003',
        explanation:
          'O while True só avança quando você pede next(ficha), nunca travando o programa.',
      },
      {
        title: 'Somando milhões sem criar lista intermediária',
        scenario: 'Passando uma expressão geradora direto para sum().',
        code: 'total = sum(n for n in range(1, 1001) if n % 2 == 0)\nprint("Soma dos pares até 1000:", total)',
        output: 'Soma dos pares até 1000: 250500',
        explanation:
          'sum() consome cada número um por um sem precisar alocar uma lista de 500 itens na memória.',
      },
    ],
    commonMistakes: [
      {
        wrong: 'g = pares_ate(6)\nprint(list(g))\nprint(list(g)) # segundo print sai vazio []!',
        right: 'print(list(pares_ate(6)))\nprint(list(pares_ate(6)))',
        why: 'Um gerador se esgota depois de percorrido uma vez. Para iterar de novo, chame a função geradora novamente.',
      },
      {
        wrong: 'Tentar fazer g[0] em um gerador',
        right: 'Usar next(g) ou percorrer com for',
        why: 'Geradores não calculam posições antecipadamente, então não suportam índice [0] nem len().',
      },
    ],
    suggestedQuestions: [
      'O que acontece quando um gerador chega ao fim e eu chamo next() de novo?',
      'Qual a diferença entre yield e return?',
      'Em que situações reais do dia a dia um gerador faz muita diferença?',
    ],
  },

  'aula-18-decoradores': {
    whyItMatters:
      'Decoradores são o segredo por trás dos frameworks modernos de Python: rotas web (@app.get), cache automático (@lru_cache), medição de tempo de execução, autenticação (@login_required) e registro de logs — tudo sem poluir a lógica principal das suas funções.',
    mentalModel:
      'Em Python, funções são objetos comuns que podem ser passados como argumento para outra função. Escrever @meu_decorador acima de def ola(): é exatamente igual a fazer ola = meu_decorador(ola). O wrapper interno executa antes e/ou depois da função original.',
    extraExamples: [
      {
        title: 'Decorador que aceita qualquer argumento (*args, **kwargs)',
        scenario: 'Tornando o decorador reutilizável para funções com qualquer quantidade de parâmetros.',
        code: 'def registrar(funcao):\n    def wrapper(*args, **kwargs):\n        print(f"Chamando {funcao.__name__} com {args}")\n        resultado = funcao(*args, **kwargs)\n        print(f"Resultado: {resultado}")\n        return resultado\n    return wrapper\n\n@registrar\ndef somar(a, b):\n    return a + b\n\nsomar(10, 25)',
        output: 'Chamando somar com (10, 25)\nResultado: 35',
        explanation:
          'Usar *args e **kwargs no wrapper permite decorar funções de 0, 1, 2 ou 10 parâmetros sem quebrar.',
      },
      {
        title: 'Preservando o nome original com functools.wraps',
        scenario: 'Boa prática profissional para não perder __name__ e docstrings da função decorada.',
        code: 'from functools import wraps\n\ndef avisar(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        return func(*args, **kwargs)\n    return wrapper\n\n@avisar\ndef calcular():\n    return 42\n\nprint("Nome preservado:", calcular.__name__, "| Valor:", calcular())',
        output: 'Nome preservado: calcular | Valor: 42',
        explanation:
          'Sem @wraps(func), calcular.__name__ mostraria "wrapper" em vez de "calcular".',
      },
      {
        title: 'Empilhando dois decoradores',
        scenario: 'Você pode aplicar mais de um decorador na mesma função.',
        code: 'def exclamar(func):\n    def wrapper():\n        return func() + "!"\n    return wrapper\n\ndef em_maiusculas(func):\n    def wrapper():\n        return func().upper()\n    return wrapper\n\n@exclamar\n@em_maiusculas\ndef mensagem():\n    return "parabéns"\n\nprint(mensagem())',
        output: 'PARABÉNS!',
        explanation:
          'Os decoradores são aplicados de baixo para cima: primeiro em_maiusculas transforma em "PARABÉNS", depois exclamar adiciona "!".',
      },
    ],
    commonMistakes: [
      {
        wrong: 'def meu_dec(func):\n    def wrapper():\n        func() # esqueceu o return!\n    return wrapper',
        right: 'def meu_dec(func):\n    def wrapper():\n        return func()\n    return wrapper',
        why: 'Se o wrapper não retornar o resultado de func(), a função decorada passa a devolver None.',
      },
      {
        wrong: 'return wrapper() # chamando com parênteses na hora errada',
        right: 'return wrapper # devolvendo a função sem executar ainda',
        why: 'O decorador deve retornar a referência da função wrapper, e não o resultado da execução dela.',
      },
    ],
    suggestedQuestions: [
      'O que é uma closure e por que o wrapper ainda lembra da função original?',
      'Como criar um decorador que recebe parâmetros, como @repetir(3)?',
      'Por que o functools.wraps é tão recomendado em projetos reais?',
    ],
  },
};

export function getLessonDeepDive(lessonId: string): LessonDeepDive {
  return (
    LESSON_DEEP_DIVES[lessonId] ?? {
      whyItMatters:
        'Este conceito é um dos blocos fundamentais para escrever programas claros, organizados e fáceis de evoluir em Python.',
      mentalModel:
        'Leia o código de cima para baixo, acompanhando como cada linha transforma os dados passo a passo.',
      extraExamples: [],
      commonMistakes: [],
      suggestedQuestions: [
        'Pode me explicar este assunto de outro jeito com uma nova analogia?',
        'Pode mostrar mais 2 exemplos práticos desse conceito?',
        'Qual é o erro mais comum de iniciantes neste tópico?',
      ],
    }
  );
}
