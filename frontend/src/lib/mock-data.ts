import type { UiLanguage } from "./translations";

export interface VideoResult { video_id: string; title: string; channel: string; duration_min: number; subject?: string; lang?: "en" | "ru"; level?: "basic" | "medium" | "advanced" }
export interface QuizQuestion { topic: string; question: Record<UiLanguage, string>; options: Record<UiLanguage, string[]>; correct: number; }
export interface MistakeProblem { topic: string; title: Record<UiLanguage, string>; lines: Record<UiLanguage, string[]>; wrongLine: number; }

export const MOCK_CONTEXT = {
  en: {
    key_concepts: ["probability theory", "independent events", "expected value"],
    hard_moments: ["The difference between the probability of one exact point on an interval (zero) and the certainty that some point will be chosen."],
  },
  ru: {
    key_concepts: ["теория вероятностей", "независимые события", "математическое ожидание"],
    hard_moments: ["Разница между вероятностью конкретной точки на отрезке (равной нулю) и фактом, что какая-то точка обязательно будет выбрана."],
  },
};

export const MOCK_QUESTIONS = {
  en: [
    { level: "basic", text: "In your own words, what is the mathematical meaning of two random events being independent?" },
    { level: "applied", text: "A die is rolled once. A random variable $X$ equals $+100$ if the result is 1 and $-20$ otherwise. Find the expected value $E(X)$." },
    { level: "nonObvious", text: "Why is the probability of choosing any exact point on an interval zero, even though choosing some point is certain?" },
  ],
  ru: [
    { level: "basic", text: "Объясните своими словами, в чем заключается математический смысл независимости двух случайных событий." },
    { level: "applied", text: "Игральная кость бросается один раз. Случайная величина $X$ равна $+100$ рублям при выпадении 1 и $-20$ рублям в остальных случаях. Найдите $E(X)$." },
    { level: "nonObvious", text: "Почему вероятность выбора любой конкретной точки на отрезке равна нулю, хотя само событие достоверно?" },
  ],
};

export const MOCK_SUMMARY = {
  en: "- **Probability** measures how likely an event is, from $0$ to $1$.\n- For independent events, $P(A\\cap B)=P(A)P(B)$.\n- Expected value is the probability-weighted average: $E(X)=\\sum x_i p_i$.\n- For a fair die, each face has probability $1/6$.\n- A continuous distribution assigns zero probability to one exact point, but positive probability to an interval.\n- Always distinguish a single outcome from the set of all possible outcomes.",
  ru: "- **Вероятность** измеряет возможность события числом от $0$ до $1$.\n- Для независимых событий $P(A\\cap B)=P(A)P(B)$.\n- Математическое ожидание — среднее, взвешенное по вероятностям: $E(X)=\\sum x_i p_i$.\n- У честной кости каждая грань выпадает с вероятностью $1/6$.\n- В непрерывном распределении вероятность одной точки равна нулю, а вероятность отрезка может быть положительной.\n- Важно различать отдельный исход и множество всех возможных исходов.",
};

export const MOCK_CHIPS = {
  en: [
    { button: "Why is one point's probability zero?", answer: "On a continuous interval there are infinitely many points. If each had the same positive probability, their total would exceed $1$. Probability is instead assigned to intervals through area, so $P(X=a)=0$ while $P(a\\leq X\\leq b)$ can be positive." },
    { button: "What is expected value in simple terms?", answer: "It is the long-run average outcome. Multiply each value by its probability and add the results: $E(X)=\\sum x_i p_i$. For a fair die, $E(X)=3.5$." },
    { button: "How do I check independence?", answer: "Events $A$ and $B$ are independent when $P(A\\cap B)=P(A)P(B)$. Knowing that one happened does not change the probability of the other." },
    { button: "Can expected value be impossible?", answer: "Yes. A die has expected value $3.5$, although no face shows $3.5$. It describes a long-run average, not a required outcome." },
    { button: "What does a random variable do?", answer: "It assigns a number to each random outcome. For example, $X$ could be the number shown by a die, turning outcomes into values we can calculate with." },
  ],
  ru: [
    { button: "Почему вероятность одной точки равна нулю?", answer: "На непрерывном отрезке бесконечно много точек. Если бы каждая имела одинаковую положительную вероятность, их сумма превысила бы $1$. Вероятность задаётся для отрезков через площадь, поэтому $P(X=a)=0$, а $P(a\\leq X\\leq b)$ может быть положительной." },
    { button: "Что такое математическое ожидание простыми словами?", answer: "Это средний результат за большое число повторений. Умножьте каждое значение на его вероятность и сложите: $E(X)=\\sum x_i p_i$. Для честной кости $E(X)=3{,}5$." },
    { button: "Как проверить независимость событий?", answer: "События $A$ и $B$ независимы, если $P(A\\cap B)=P(A)P(B)$. Наступление одного не меняет вероятность другого." },
    { button: "Может ли ожидание быть невозможным исходом?", answer: "Да. Математическое ожидание кости равно $3{,}5$, хотя такой грани нет. Это среднее за много повторений, а не обязательный исход." },
    { button: "Что делает случайная величина?", answer: "Она сопоставляет каждому случайному исходу число. Например, $X$ может быть числом на грани кости, и тогда с исходами можно выполнять вычисления." },
  ],
};

export const MOCK_TASK = {
  en: "Find the expected value for a fair die roll, where the random variable takes values from 1 to 6 with equal probabilities of $1/6$.",
  ru: "Найдите математическое ожидание при броске игральной кости, если случайная величина принимает значения от 1 до 6 с равными вероятностями, равными $1/6$.",
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  { topic: "algebra", question: { en: "Solve $2x+6=18$.", ru: "Решите $2x+6=18$.", kz: "$2x+6=18$ теңдеуін шешіңіз." }, options: { en: ["4", "6", "8", "12"], ru: ["4", "6", "8", "12"], kz: ["4", "6", "8", "12"] }, correct: 1 },
  { topic: "functions", question: { en: "What is the slope of $y=3x-2$?", ru: "Чему равен угловой коэффициент $y=3x-2$?", kz: "$y=3x-2$ функциясының бұрыштық коэффициенті неге тең?" }, options: { en: ["-2", "2", "3", "1"], ru: ["-2", "2", "3", "1"], kz: ["-2", "2", "3", "1"] }, correct: 2 },
  { topic: "probability", question: { en: "What is the probability of heads on a fair coin?", ru: "Какова вероятность орла на честной монете?", kz: "Әділ тиынның елтаңба түсу ықтималдығы қандай?" }, options: { en: ["1/4", "1/3", "1/2", "1"], ru: ["1/4", "1/3", "1/2", "1"], kz: ["1/4", "1/3", "1/2", "1"] }, correct: 2 },
  { topic: "trigonometry", question: { en: "Find $\\sin(30^\\circ)$.", ru: "Найдите $\\sin(30^\\circ)$.", kz: "$\\sin(30^\\circ)$ мәнін табыңыз." }, options: { en: ["1/2", "√2/2", "√3/2", "1"], ru: ["1/2", "√2/2", "√3/2", "1"], kz: ["1/2", "√2/2", "√3/2", "1"] }, correct: 0 },
  { topic: "geometry", question: { en: "A triangle's angles are 50° and 60°. Find the third.", ru: "Два угла треугольника равны 50° и 60°. Найдите третий.", kz: "Үшбұрыштың екі бұрышы 50° және 60°. Үшіншісін табыңыз." }, options: { en: ["60°", "70°", "80°", "90°"], ru: ["60°", "70°", "80°", "90°"], kz: ["60°", "70°", "80°", "90°"] }, correct: 1 },
  { topic: "algebra", question: { en: "Factor $x^2-9$.", ru: "Разложите на множители $x^2-9$.", kz: "$x^2-9$ өрнегін көбейткіштерге жіктеңіз." }, options: { en: ["(x-3)(x+3)", "(x-9)(x+1)", "(x-3)²", "(x+3)²"], ru: ["(x-3)(x+3)", "(x-9)(x+1)", "(x-3)²", "(x+3)²"], kz: ["(x-3)(x+3)", "(x-9)(x+1)", "(x-3)²", "(x+3)²"] }, correct: 0 },
  { topic: "functions", question: { en: "If $f(x)=x^2$, what is $f(-3)$?", ru: "Если $f(x)=x^2$, чему равно $f(-3)$?", kz: "$f(x)=x^2$ болса, $f(-3)$ неге тең?" }, options: { en: ["-9", "-6", "6", "9"], ru: ["-9", "-6", "6", "9"], kz: ["-9", "-6", "6", "9"] }, correct: 3 },
  { topic: "probability", question: { en: "A fair die is rolled. Find $P(X>4)$.", ru: "Брошена честная кость. Найдите $P(X>4)$.", kz: "Әділ сүйек лақтырылды. $P(X>4)$ мәнін табыңыз." }, options: { en: ["1/6", "1/3", "1/2", "2/3"], ru: ["1/6", "1/3", "1/2", "2/3"], kz: ["1/6", "1/3", "1/2", "2/3"] }, correct: 1 },
  { topic: "trigonometry", question: { en: "Find $\\cos(0)$.", ru: "Найдите $\\cos(0)$.", kz: "$\\cos(0)$ мәнін табыңыз." }, options: { en: ["0", "1/2", "1", "-1"], ru: ["0", "1/2", "1", "-1"], kz: ["0", "1/2", "1", "-1"] }, correct: 2 },
  { topic: "geometry", question: { en: "Find the area of a rectangle with sides 4 and 7.", ru: "Найдите площадь прямоугольника со сторонами 4 и 7.", kz: "Қабырғалары 4 және 7 тіктөртбұрыштың ауданын табыңыз." }, options: { en: ["11", "22", "28", "32"], ru: ["11", "22", "28", "32"], kz: ["11", "22", "28", "32"] }, correct: 2 },
];

export const MISTAKE_PROBLEMS: MistakeProblem[] = [
  { topic: "algebra", title: { en: "Solve $2(x+3)=14$", ru: "Решите $2(x+3)=14$", kz: "$2(x+3)=14$ теңдеуін шешіңіз" }, lines: { en: ["$2x+6=14$", "$2x=14+6$", "$2x=20$", "$x=10$"], ru: ["$2x+6=14$", "$2x=14+6$", "$2x=20$", "$x=10$"], kz: ["$2x+6=14$", "$2x=14+6$", "$2x=20$", "$x=10$"] }, wrongLine: 1 },
  { topic: "functions", title: { en: "Differentiate $f(x)=x^3$", ru: "Найдите производную $f(x)=x^3$", kz: "$f(x)=x^3$ функциясының туындысын табыңыз" }, lines: { en: ["Use the power rule", "$f'(x)=3x^{3-1}$", "$f'(x)=3x$", "The answer is $3x$"], ru: ["Используем правило степени", "$f'(x)=3x^{3-1}$", "$f'(x)=3x$", "Ответ: $3x$"], kz: ["Дәреже ережесін қолданамыз", "$f'(x)=3x^{3-1}$", "$f'(x)=3x$", "Жауабы: $3x$"] }, wrongLine: 2 },
  { topic: "probability", title: { en: "Two independent events: $P(A)=0.5$, $P(B)=0.4$", ru: "Независимые события: $P(A)=0{,}5$, $P(B)=0{,}4$", kz: "Тәуелсіз оқиғалар: $P(A)=0{,}5$, $P(B)=0{,}4$" }, lines: { en: ["$P(A\\cap B)=P(A)P(B)$", "$P(A\\cap B)=0.5+0.4$", "$P(A\\cap B)=0.9$", "The events are independent"], ru: ["$P(A\\cap B)=P(A)P(B)$", "$P(A\\cap B)=0{,}5+0{,}4$", "$P(A\\cap B)=0{,}9$", "События независимы"], kz: ["$P(A\\cap B)=P(A)P(B)$", "$P(A\\cap B)=0{,}5+0{,}4$", "$P(A\\cap B)=0{,}9$", "Оқиғалар тәуелсіз"] }, wrongLine: 1 },
  { topic: "geometry", title: { en: "Find the hypotenuse when legs are 3 and 4", ru: "Найдите гипотенузу при катетах 3 и 4", kz: "Катеттері 3 және 4 болғанда гипотенузаны табыңыз" }, lines: { en: ["$c^2=a^2+b^2$", "$c^2=3^2+4^2$", "$c^2=25$", "$c=7$"], ru: ["$c^2=a^2+b^2$", "$c^2=3^2+4^2$", "$c^2=25$", "$c=7$"], kz: ["$c^2=a^2+b^2$", "$c^2=3^2+4^2$", "$c^2=25$", "$c=7$"] }, wrongLine: 3 },
];

export const TOPIC_LABELS: Record<string, Record<UiLanguage, string>> = {
  algebra: { en: "Algebra", ru: "Алгебра", kz: "Алгебра" },
  functions: { en: "Functions", ru: "Функции", kz: "Функциялар" },
  probability: { en: "Probability", ru: "Вероятность", kz: "Ықтималдық" },
  trigonometry: { en: "Trigonometry", ru: "Тригонометрия", kz: "Тригонометрия" },
  geometry: { en: "Geometry", ru: "Геометрия", kz: "Геометрия" },
  practice: { en: "Lesson practice", ru: "Практика по уроку", kz: "Сабақ практикасы" },
};
