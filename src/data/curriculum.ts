import type { GlossaryTerm, LevelInfo, Lesson, SandboxTemplate } from '../types/curriculum';
import { LESSONS_PART_1 } from './lessonsPart1';
import { LESSONS_PART_2 } from './lessonsPart2';

export const LEVELS: LevelInfo[] = [
  {
    id: 'primeiros-passos',
    order: 1,
    title: 'Primeiros Passos',
    tierLabel: 'Iniciante · Do Zero',
    description:
      'Para quem nunca escreveu uma linha de código. Aprenda a exibir textos, guardar dados em variáveis, fazer contas e montar frases.',
  },
  {
    id: 'decisoes-e-repeticao',
    order: 2,
    title: 'Decisões e Repetição',
    tierLabel: 'Básico · Lógica',
    description:
      'Ensine o computador a escolher caminhos diferentes com if/else e repetir tarefas automaticamente com for e while.',
  },
  {
    id: 'estruturas-e-funcoes',
    order: 3,
    title: 'Dados e Funções',
    tierLabel: 'Intermediário',
    description:
      'Organize coleções com listas e dicionários, crie suas próprias funções reutilizáveis e proteja o código contra imprevistos.',
  },
  {
    id: 'python-avancado',
    order: 4,
    title: 'Python Elegante e Objetos',
    tierLabel: 'Avançado',
    description:
      'Domine List Comprehensions, funções flexíveis (*args) e Programação Orientada a Objetos com classes e herança.',
  },
  {
    id: 'especialista',
    order: 5,
    title: 'Arquitetura Especialista',
    tierLabel: 'Especialista',
    description:
      'Domine geradores de alta performance (yield), closures e decoradores (@decorator) usados em sistemas profissionais.',
  },
];

export const ALL_LESSONS: Lesson[] = [...LESSONS_PART_1, ...LESSONS_PART_2];

export function getLessonById(id: string): Lesson {
  return ALL_LESSONS.find((l) => l.id === id) ?? ALL_LESSONS[0];
}

export function getLevelById(levelId: string): LevelInfo {
  return LEVELS.find((lv) => lv.id === levelId) ?? LEVELS[0];
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'print',
    term: 'print()',
    englishOrigin: 'Imprimir / Mostrar',
    category: 'Fundamentos',
    simpleMeaning: 'Comando que escreve uma mensagem ou resultado na tela para você ver.',
    analogy: 'É como colar um bilhete visível na porta da geladeira.',
    example: 'print("Olá, mundo!")',
  },
  {
    id: 'variavel',
    term: 'Variável',
    englishOrigin: 'Variable',
    category: 'Fundamentos',
    simpleMeaning: 'Um espaço na memória com nome escolhido por você para guardar um valor.',
    analogy: 'Um pote de cozinha com uma etiqueta na frente dizendo o que tem dentro.',
    example: 'nome = "Lucas"\nidade = 25',
  },
  {
    id: 'string',
    term: 'String (str)',
    englishOrigin: 'Cadeia de caracteres',
    category: 'Fundamentos',
    simpleMeaning: 'Qualquer texto escrito entre aspas simples ou duplas.',
    analogy: 'Um colar de letras enfileiradas uma atrás da outra.',
    example: 'saudacao = "Bom dia!"',
  },
  {
    id: 'int-float',
    term: 'int e float',
    englishOrigin: 'Integer / Floating-point',
    category: 'Fundamentos',
    simpleMeaning: 'int são números inteiros (10); float são números com casas decimais usando ponto (10.5).',
    analogy: 'int é a quantidade de maçãs; float é o preço em reais com centavos.',
    example: 'quantidade = 3\npreco = 4.90',
  },
  {
    id: 'fstring',
    term: 'f-string',
    englishOrigin: 'Formatted String',
    category: 'Fundamentos',
    simpleMeaning: 'Texto com a letra f antes das aspas que permite encaixar variáveis dentro de {chaves}.',
    analogy: 'Um convite pronto com lacunas que o computador preenche automaticamente.',
    example: 'nome = "Bia"\nprint(f"Oi, {nome}!")',
  },
  {
    id: 'indentacao',
    term: 'Indentação',
    englishOrigin: 'Indentation (recuo)',
    category: 'Fundamentos',
    simpleMeaning: 'Os 4 espaços no início da linha que indicam o que está "dentro" de um if, for, while ou def.',
    analogy: 'Os tópicos recuados dentro de um capítulo de livro.',
    example: 'if True:\n    print("Estou dentro do if!")',
  },
  {
    id: 'booleano',
    term: 'Booleano (bool)',
    englishOrigin: 'Boolean',
    category: 'Lógica',
    simpleMeaning: 'Um valor que só pode ser True (Verdadeiro) ou False (Falso).',
    analogy: 'Um interruptor de luz: ou está ligado (True) ou desligado (False).',
    example: 'esta_chovendo = False',
  },
  {
    id: 'condicional',
    term: 'if / elif / else',
    englishOrigin: 'Se / Senão se / Senão',
    category: 'Lógica',
    simpleMeaning: 'Estrutura que permite ao programa escolher caminhos diferentes conforme uma regra.',
    analogy: 'Um semáforo: se verde siga, senão se amarelo reduza, senão pare.',
    example: 'if idade >= 18:\n    print("Adulto")\nelse:\n    print("Menor")',
  },
  {
    id: 'loop-for',
    term: 'Laço for',
    englishOrigin: 'Para cada...',
    category: 'Lógica',
    simpleMeaning: 'Repete um bloco de código para cada item de uma sequência ou contagem.',
    analogy: 'Carimbar um por um todos os envelopes de uma pilha.',
    example: 'for i in range(1, 4):\n    print(i)',
  },
  {
    id: 'loop-while',
    term: 'Laço while',
    englishOrigin: 'Enquanto...',
    category: 'Lógica',
    simpleMeaning: 'Repete um bloco de código enquanto uma condição continuar verdadeira.',
    analogy: 'Continuar enchendo o copo enquanto ainda não chegou na borda.',
    example: 'x = 1\nwhile x <= 3:\n    print(x)\n    x += 1',
  },
  {
    id: 'lista',
    term: 'Lista (list)',
    englishOrigin: 'List',
    category: 'Estruturas',
    simpleMeaning: 'Coleção ordenada de vários itens entre colchetes [ ], começando sempre na posição 0.',
    analogy: 'Uma lista de compras numerada onde o primeiro item é o nº 0.',
    example: 'itens = ["pão", "leite"]\nitens.append("café")',
  },
  {
    id: 'dicionario',
    term: 'Dicionário (dict)',
    englishOrigin: 'Dictionary',
    category: 'Estruturas',
    simpleMeaning: 'Coleção de pares chave: valor entre chaves { }, ideal para buscar dados pelo nome.',
    analogy: 'A agenda de contatos do celular: você procura o nome e acha o telefone.',
    example: 'contato = {"nome": "Ana", "tel": "9999-1234"}',
  },
  {
    id: 'funcao',
    term: 'Função (def / return)',
    englishOrigin: 'Define / Return',
    category: 'Estruturas',
    simpleMeaning: 'Um bloco de código com nome que recebe dados, processa e devolve um resultado.',
    analogy: 'Um liquidificador: você põe frutas (parâmetros) e recebe suco pronto (return).',
    example: 'def somar(a, b):\n    return a + b',
  },
  {
    id: 'try-except',
    term: 'try / except',
    englishOrigin: 'Tentar / Exceto',
    category: 'Estruturas',
    simpleMeaning: 'Trata erros esperados sem deixar o programa inteiro fechar bruscamente.',
    analogy: 'A rede de segurança embaixo do trapezista no circo.',
    example: 'try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print("Sem divisão por zero!")',
  },
  {
    id: 'comprehension',
    term: 'List Comprehension',
    englishOrigin: 'Compreensão de Lista',
    category: 'Avançado',
    simpleMeaning: 'Maneira concisa e elegante de criar novas listas filtrando e transformando dados em uma linha.',
    analogy: 'Uma esteira automática que já filtra e embala frutas ao mesmo tempo.',
    example: 'dobros = [x * 2 for x in [1, 2, 3]]',
  },
  {
    id: 'args-kwargs',
    term: '*args e **kwargs',
    englishOrigin: 'Arguments / Keyword Arguments',
    category: 'Avançado',
    simpleMeaning: 'Permitem que uma função aceite qualquer quantidade de argumentos extras.',
    analogy: 'Um carrinho elástico que aceita quantos produtos você colocar.',
    example: 'def somar(*nums):\n    return sum(nums)',
  },
  {
    id: 'classe-objeto',
    term: 'Classe e Objeto (POO)',
    englishOrigin: 'Class / Object',
    category: 'Avançado',
    simpleMeaning: 'Classe é o molde com dados e ações; Objeto é cada item real construído com esse molde.',
    analogy: 'Classe é a planta da casa; Objetos são as casas construídas com aquela planta.',
    example: 'class Pessoa:\n    def __init__(self, nome):\n        self.nome = nome',
  },
  {
    id: 'gerador',
    term: 'Gerador (yield)',
    englishOrigin: 'Generator / Produzir',
    category: 'Avançado',
    simpleMeaning: 'Função que entrega um item por vez sob demanda, economizando muita memória.',
    analogy: 'A máquina de senhas do banco que só imprime o próximo papel quando você aperta o botão.',
    example: 'def contar():\n    yield 1\n    yield 2',
  },
  {
    id: 'decorador',
    term: 'Decorador (@)',
    englishOrigin: 'Decorator',
    category: 'Avançado',
    simpleMeaning: 'Função que embrulha outra função para adicionar recursos extras sem alterar o original.',
    analogy: 'Embrulhar um presente com papel e laço sem abrir a caixa de dentro.',
    example: '@meu_decorador\ndef salvar():\n    return "ok"',
  },
];

export const SANDBOX_TEMPLATES: SandboxTemplate[] = [
  {
    id: 'boas-vindas',
    title: 'Cartão interativo',
    levelLabel: 'Iniciante',
    description: 'Teste variáveis, contas e f-strings alterando os valores abaixo.',
    code: `nome = "Visitante"\nano_nascimento = 1998\nano_atual = 2026\nidade = ano_atual - ano_nascimento\n\nprint(f"Olá, {nome}!")\nprint(f"Em {ano_atual}, você completa {idade} anos.")\n`,
  },
  {
    id: 'tabuada',
    title: 'Gerador de tabuada',
    levelLabel: 'Básico',
    description: 'Veja como 3 linhas de código com for geram a tabuada completa.',
    code: `numero = 7\nprint(f"Tabuada do {numero}:")\n\nfor i in range(1, 11):\n    print(f"{numero} x {i:2d} = {numero * i}")\n`,
  },
  {
    id: 'carrinho',
    title: 'Carrinho de compras',
    levelLabel: 'Intermediário',
    description: 'Listas de dicionários e funções calculando subtotal e desconto.',
    code: `carrinho = [\n    {"item": "Caderno", "preco": 24.90},\n    {"item": "Caneta Azul", "preco": 5.50},\n    {"item": "Mochila", "preco": 149.90},\n]\n\ntotal = sum(produto["preco"] for produto in carrinho)\n\nfor p in carrinho:\n    print(f"- {p['item']}: R$ {p['preco']:.2f}")\n\nprint(f"\\nTotal da compra: R$ {total:.2f}")\n`,
  },
  {
    id: 'fibonacci-gen',
    title: 'Fibonacci com Gerador (yield)',
    levelLabel: 'Especialista',
    description: 'Gera números da famosa sequência de Fibonacci sob demanda.',
    code: `def fibonacci(quantidade):\n    a, b = 0, 1\n    for _ in range(quantidade):\n        yield a\n        a, b = b, a + b\n\nsequencia = list(fibonacci(10))\nprint("Os 10 primeiros números de Fibonacci:")\nprint(sequencia)\n`,
  },
];
