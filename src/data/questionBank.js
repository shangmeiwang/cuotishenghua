/**
 * 四六级题库 —— 按知识点分类
 * 题型: banked(选词填空15选10) / match(长篇匹配) / reading(仔细阅读) / trans(翻译)
 * 错误分类: V(词汇) / G(语法) / Lo(逻辑) / S(长难句)
 */

export const questionBank = {
  // ============ 仔细阅读（单项选择）============
  reading: [
    {
      id: 'r001',
      type: 'reading',
      category: 'V',
      subCategory: '形近词混淆',
      difficulty: 4,
      passage: 'The testing effect, a well-documented phenomenon in cognitive psychology, suggests that the act of retrieving information from memory actually strengthens the memory trace. Even when retrieval is effortful or incomplete, the attempt itself produces more durable learning than passive re-reading.',
      question: 'According to the passage, what is the "testing effect"?',
      options: [
        'A test that measures learning outcomes effectively',
        'A phenomenon where retrieval strengthens memory retention',
        'The effect of testing on students\' anxiety levels',
        'A method of passive reading that improves comprehension'
      ],
      answer: 1,
      attribution: '词汇类(V) - 核心概念理解偏差："testing effect" 指提取(retrieval)巩固记忆，而非测量(measure)学习效果'
    },
    {
      id: 'r002',
      type: 'reading',
      category: 'V',
      subCategory: '形近词混淆',
      difficulty: 4,
      passage: 'The researcher was adept at identifying subtle patterns in the data that others had overlooked. Her ability to adapt her methodology to each new dataset was equally impressive.',
      question: 'The word "adept" in the passage is closest in meaning to ____.',
      options: ['adapt', 'adopt', 'skilled', 'adequate'],
      answer: 2,
      attribution: '词汇类(V) - 形近词混淆：adept(擅长的) vs adapt(适应) vs adopt(采纳) vs adequate(足够的)'
    },
    {
      id: 'r003',
      type: 'reading',
      category: 'V',
      subCategory: '熟词生义',
      difficulty: 5,
      passage: 'The company\'s stock took a sharp dive after the quarterly report, but analysts believe the market overreacted. The fundamentals remain sound, and the current price may represent a bargain for patient investors.',
      question: 'The word "sound" in the passage most probably means ____.',
      options: ['噪声', '听起来', '健康的/坚实的', '深度的'],
      answer: 2,
      attribution: '词汇类(V) - 熟词生义："sound" 常见义为"声音"，此处为"健康的、坚实的"，描述基本面状况'
    },
    {
      id: 'r004',
      type: 'reading',
      category: 'V',
      subCategory: '固定搭配',
      difficulty: 4,
      passage: 'The professor insisted that all assignments be submitted on time. Students who failed to comply with this requirement would have their grades penalized.',
      question: 'The phrase "comply with" in the passage means ____.',
      options: ['complain about', 'conform to', 'compete with', 'compare to'],
      answer: 1,
      attribution: '词汇类(V) - 固定搭配混淆：comply with=遵守 vs complain about=抱怨 vs compete with=竞争'
    },
    {
      id: 'r005',
      type: 'reading',
      category: 'V',
      subCategory: '形近词混淆',
      difficulty: 4,
      passage: 'The principal reason for the project\'s failure was a lack of clear communication between departments. The team leader, in principle, agreed with this assessment but pointed to additional contributing factors.',
      question: 'What does the word "principal" mean in this context?',
      options: ['原则', '主要的', '校长', '本金'],
      answer: 1,
      attribution: '词汇类(V) - 形近词混淆：principal(主要的) vs principle(原则)'
    },
    {
      id: 'r006',
      type: 'reading',
      category: 'G',
      subCategory: '从句结构',
      difficulty: 4,
      passage: 'The study, which was conducted over a period of five years, revealed that students who regularly engaged in retrieval practice performed significantly better than those who relied solely on re-reading.',
      question: 'What does "which" in the sentence refer to?',
      options: ['students', 'the study', 'five years', 'retrieval practice'],
      answer: 1,
      attribution: '语法类(G) - 非限定性定语从句："which" 指代先行词 "the study"'
    },
    {
      id: 'r007',
      type: 'reading',
      category: 'G',
      subCategory: '虚拟语气',
      difficulty: 5,
      passage: 'Had the researchers included a control group, the conclusions would have been far more robust. As it stands, the findings, while suggestive, remain open to alternative interpretations.',
      question: 'According to the passage, the research conclusions are ____.',
      options: [
        'completely invalid', 'well-supported by evidence',
        'suggestive but not fully convincing', 'rejected by the scientific community'
      ],
      answer: 2,
      attribution: '语法类(G) - 虚拟语气理解："Had...would have been" 是对过去的虚拟，表示实际情况没有对照组'
    },
    {
      id: 'r008',
      type: 'reading',
      category: 'G',
      subCategory: '时态语态',
      difficulty: 3,
      passage: 'The new software has been adopted by over 500 schools since its release last year. By next June, it is expected that the number will have doubled.',
      question: 'What can be inferred from the passage?',
      options: [
        'The software was released this year',
        'The software currently has 500 users',
        'The adoption rate is projected to grow significantly',
        'Schools are reluctant to adopt the software'
      ],
      answer: 2,
      attribution: '语法类(G) - 时态判断："has been adopted"(现在完成时) + "will have doubled"(将来完成时) 表示持续增长'
    },
    {
      id: 'r009',
      type: 'reading',
      category: 'Lo',
      subCategory: '因果推断',
      difficulty: 4,
      passage: 'Sleep deprivation has been linked to decreased cognitive performance. However, the direction of causality remains unclear: does poor sleep cause cognitive decline, or do individuals with cognitive difficulties simply sleep worse?',
      question: 'What is the author\'s main point about the relationship between sleep and cognition?',
      options: [
        'Poor sleep definitely causes cognitive decline',
        'Cognitive decline definitely causes poor sleep',
        'The causal direction between sleep and cognition is uncertain',
        'There is no relationship between sleep and cognition'
      ],
      answer: 2,
      attribution: '逻辑类(Lo) - 因果关系误判：作者明确指出因果方向"remains unclear"，非确定关系'
    },
    {
      id: 'r010',
      type: 'reading',
      category: 'Lo',
      subCategory: '主旨概括',
      difficulty: 4,
      passage: 'While early studies suggested that multitasking improves productivity, more recent research paints a different picture. Neuroscientists have found that the brain does not actually perform multiple tasks simultaneously; instead, it switches rapidly between tasks, incurring a "switching cost" that reduces overall efficiency. Furthermore, chronic multitaskers perform worse on tests of attention and memory than those who focus on one task at a time.',
      question: 'What is the main idea of the passage?',
      options: [
        'Multitasking is the key to workplace productivity',
        'The brain can handle multiple complex tasks at once',
        'Multitasking actually reduces efficiency due to switching costs',
        'Chronic multitaskers have better memory than focused workers'
      ],
      answer: 2,
      attribution: '逻辑类(Lo) - 主旨概括偏差：全文论证多任务降低效率，而非提高生产力'
    },
    {
      id: 'r011',
      type: 'reading',
      category: 'Lo',
      subCategory: '过度推断',
      difficulty: 5,
      passage: 'A study of 200 college students found that those who took handwritten notes scored higher on conceptual questions than those who typed their notes. However, on factual recall questions, there was no significant difference between the two groups.',
      question: 'Which of the following conclusions is best supported by the passage?',
      options: [
        'Handwriting notes is always superior to typing',
        'Typing notes should be banned in all classrooms',
        'Handwritten notes may help with conceptual understanding',
        'There is no reason to ever type notes'
      ],
      answer: 2,
      attribution: '逻辑类(Lo) - 过度推断：研究仅表明手写笔记对概念理解有优势，不能说"总是更好"'
    },
    {
      id: 'r012',
      type: 'reading',
      category: 'Lo',
      subCategory: '指代关系',
      difficulty: 3,
      passage: 'Artificial intelligence has made remarkable progress in recent years. However, it still struggles with tasks that require common sense reasoning—an area where humans maintain a decisive advantage.',
      question: 'What does "it" in the second sentence refer to?',
      options: ['recent years', 'remarkable progress', 'artificial intelligence', 'common sense'],
      answer: 2,
      attribution: '逻辑类(Lo) - 指代关系误判："it" 指代前句主语 "artificial intelligence"'
    },
    {
      id: 'r013',
      type: 'reading',
      category: 'S',
      subCategory: '嵌套从句',
      difficulty: 5,
      passage: 'The theory that the language we speak, which is shaped by the culture in which we are raised, determines not only how we communicate but also how we perceive the world around us has been both influential and controversial in the field of linguistics.',
      question: 'What is the subject of the main clause in this sentence?',
      options: ['the language', 'the culture', 'the theory', 'the world'],
      answer: 2,
      attribution: '长难句类(S) - 嵌套从句主干识别：主句主语是"the theory"，后面全是定语从句修饰'
    },
    {
      id: 'r014',
      type: 'reading',
      category: 'S',
      subCategory: '倒装结构',
      difficulty: 5,
      passage: 'Not only did the experiment confirm the original hypothesis, but it also revealed unexpected patterns that opened up entirely new avenues of inquiry.',
      question: 'What does the sentence structure "Not only did..." emphasize?',
      options: [
        'The experiment failed', 'Only one finding was significant',
        'Two findings: confirmation AND unexpected patterns',
        'The hypothesis was rejected'
      ],
      answer: 2,
      attribution: '长难句类(S) - 倒装结构理解："Not only did..." = 不仅……而且……，连接两个发现'
    },
    {
      id: 'r015',
      type: 'reading',
      category: 'S',
      subCategory: '省略句',
      difficulty: 4,
      passage: 'The researchers expected the treatment group to outperform the control group, and indeed they did, though not by as wide a margin as had been anticipated.',
      question: 'What does "they did" mean in this context?',
      options: [
        'They expected', 'They controlled',
        'They outperformed', 'They anticipated'
      ],
      answer: 2,
      attribution: '长难句类(S) - 省略结构："they did" = "they did outperform the control group"'
    }
  ],

  // ============ 选词填空（15选10）============
  bankedCloze: [
    {
      id: 'b001',
      type: 'bankedCloze',
      category: 'V',
      difficulty: 4,
      passage: 'Research on memory ___ has shown that the process of actively recalling information is far more ___ than simply reading it again. This ___, known as the testing effect, has been ___ by numerous studies. Students who ___ retrieval practice tend to remember material for longer periods.',
      wordBank: [
        'retention', 'effective', 'phenomenon', 'confirmed', 'engage in',
        'ignore', 'inefficient', 'theory', 'denied', 'abandon',
        'comprehension', 'passive', 'hypothesis', 'rejected', 'participate'
      ],
      answers: [0, 1, 2, 3, 4],
      attribution: '词汇类(V) - 选词需结合语境：retention=记忆保持, effective=有效的, phenomenon=现象, confirmed=被证实, engage in=参与'
    },
    {
      id: 'b002',
      type: 'bankedCloze',
      category: 'G',
      difficulty: 4,
      passage: 'The project, ___ was launched last year, has already attracted ___ 500 participants. The results, ___ are still being analyzed, appear to be promising. The team leader, ___ expertise in this area is widely recognized, will present the findings next month.',
      wordBank: [
        'which', 'over', 'that', 'whose', 'what',
        'when', 'who', 'where', 'above', 'more',
        'these', 'those', 'whom', 'with', 'among'
      ],
      answers: [0, 1, 2, 3],
      attribution: '语法类(G) - 定语从句关系词选择：which指物, over=超过, that指物(限制性), whose=所有格'
    }
  ],

  // ============ 长篇匹配 ============
  matching: [
    {
      id: 'm001',
      type: 'matching',
      category: 'Lo',
      difficulty: 4,
      passage: `[A] The concept of spaced repetition has been studied extensively in cognitive science. Research consistently shows that distributing learning sessions over time leads to better long-term retention than massed practice.

[B] One practical application of this principle is the Leitner system, which uses flashcards organized into boxes based on how well the learner knows each card.

[C] Digital tools have made spaced repetition more accessible. Apps like Anki and Memrise use algorithms to schedule reviews at optimal intervals.

[D] Despite its effectiveness, spaced repetition requires discipline. The algorithm can only work if the learner consistently engages with the material.

[E] Recent studies have extended the principle beyond vocabulary learning to other domains, including mathematics, programming, and musical instrument practice.

[F] The key insight from research is that the optimal review interval depends on how well the material is remembered. Items that are easily recalled can be reviewed less frequently, while difficult items need more frequent practice.

[G] Some critics argue that spaced repetition focuses too much on rote memorization at the expense of deeper understanding. However, proponents counter that automatic recall of basic facts frees up cognitive resources for higher-level thinking.`,
      questions: [
        { q: 'This paragraph explains how review scheduling should adapt based on difficulty.', answer: 'F' },
        { q: 'This paragraph mentions traditional methods that use physical cards.', answer: 'B' },
        { q: 'This paragraph acknowledges a potential weakness of the approach.', answer: 'G' },
        { q: 'This paragraph discusses the broader applicability beyond language learning.', answer: 'E' },
        { q: 'This paragraph emphasizes the importance of user commitment.', answer: 'D' }
      ],
      attribution: '逻辑类(Lo) - 段落信息匹配：需要识别每段核心信息并匹配题干关键词'
    }
  ],

  // ============ 翻译题 ============
  translation: [
    {
      id: 't001',
      type: 'translation',
      category: 'G',
      difficulty: 4,
      chinese: '随着智能手机的普及，人们获取信息的方式发生了巨大变化。',
      reference: 'With the widespread use of smartphones, the way people access information has undergone tremendous changes.',
      keyPoints: ['With...use', 'the way people...', 'has undergone']
    },
    {
      id: 't002',
      type: 'translation',
      category: 'G',
      difficulty: 4,
      chinese: '只有通过反复练习，学生才能真正掌握这些复杂的语法规则。',
      reference: 'Only through repeated practice can students truly master these complex grammar rules.',
      keyPoints: ['Only through...', '倒装 can students', 'truly master']
    },
    {
      id: 't003',
      type: 'translation',
      category: 'V',
      difficulty: 3,
      chinese: '这个理论已被多项研究所证实，被认为是认知心理学领域最重要的发现之一。',
      reference: 'This theory has been confirmed by multiple studies and is considered one of the most important findings in the field of cognitive psychology.',
      keyPoints: ['has been confirmed', 'is considered', 'one of the most important findings']
    }
  ]
}

/**
 * 自适应强化练习题（针对薄弱知识点）
 */
export const reinforcementBank = {
  V: {
    '形近词混淆': [
      {
        id: 'v001', type: 'reading', question: 'The company needs to ___ to the changing market conditions quickly.',
        options: ['adapt', 'adopt', 'adept', 'adult'], answer: 0,
        attribution: '词汇类(V) - 形近词：adapt=适应, adopt=采纳, adept=擅长的'
      },
      {
        id: 'v002', type: 'reading', question: 'The ___ difference between the two proposals is that one focuses on cost while the other on quality.',
        options: ['principal', 'principle', 'primitive', 'priority'], answer: 0,
        attribution: '词汇类(V) - 形近词：principal=主要的, principle=原则'
      },
      {
        id: 'v003', type: 'reading', question: 'The new policy will ___ all employees regardless of their position.',
        options: ['effect', 'affect', 'infect', 'defect'], answer: 1,
        attribution: '词汇类(V) - 形近词：affect(v.)=影响, effect(n.)=效果'
      }
    ],
    '熟词生义': [
      {
        id: 'v101', type: 'reading', question: 'The company plans to ___ a new product line next quarter.',
        options: ['launch', 'lunch', 'lunge', 'latch'], answer: 0,
        attribution: '词汇类(V) - 熟词新用：launch 常见义"发射"，此处为"推出(产品)"'
      },
      {
        id: 'v102', type: 'reading', question: 'The athlete had to ___ the final race due to injury.',
        options: ['scratch', 'stretch', 'scrub', 'scrap'], answer: 0,
        attribution: '词汇类(V) - 熟词生义：scratch 常见义"抓挠"，此处为"退出(比赛)"'
      }
    ],
    '固定搭配': [
      {
        id: 'v201', type: 'reading', question: 'Students must comply ___ the school regulations.',
        options: ['with', 'to', 'for', 'at'], answer: 0,
        attribution: '词汇类(V) - 固定搭配：comply with=遵守'
      }
    ]
  },
  G: {
    '从句结构': [
      {
        id: 'g001', type: 'reading',
        question: 'The book, ___ was published in 2020, has become a bestseller.',
        options: ['that', 'which', 'what', 'who'], answer: 1,
        attribution: '语法类(G) - 非限定定语从句只能用 which'
      },
      {
        id: 'g002', type: 'reading',
        question: 'This is the school ___ I studied ten years ago.',
        options: ['where', 'which', 'that', 'what'], answer: 0,
        attribution: '语法类(G) - 定语从句关系副词：where=地点(在学校学习)'
      }
    ],
    '虚拟语气': [
      {
        id: 'g101', type: 'reading',
        question: 'If I ___ you, I would accept the offer.',
        options: ['am', 'was', 'were', 'be'], answer: 2,
        attribution: '语法类(G) - 虚拟语气：与现在事实相反用 were'
      }
    ],
    '时态语态': [
      {
        id: 'g201', type: 'reading',
        question: 'By the end of next year, the bridge ___.',
        options: ['will complete', 'will be completed', 'will have been completed', 'completes'], answer: 2,
        attribution: '语法类(G) - 将来完成时：by + 将来时间 → will have done'
      }
    ]
  },
  Lo: {
    '因果推断': [
      {
        id: 'lo001', type: 'reading',
        passage: 'The factory reduced its workforce by 30%. However, production levels remained the same. This suggests that automation had already been implemented.',
        question: 'What can be inferred from the passage?',
        options: [
          'The factory is struggling financially',
          'Automation offset the reduction in workforce',
          'Production will soon decline',
          'The workers were not productive'
        ],
        answer: 1,
        attribution: '逻辑类(Lo) - 因果关系：裁员后产量不变 → 自动化已替代人力'
      }
    ],
    '主旨概括': [
      {
        id: 'lo101', type: 'reading',
        passage: 'Social media platforms have transformed how news is consumed. However, the algorithms that determine what users see often create "filter bubbles," where people are exposed only to viewpoints that reinforce their existing beliefs. This has raised concerns about political polarization.',
        question: 'The main concern raised in the passage is about ____.',
        options: [
          'the speed of news delivery', 'the cost of social media',
          'algorithm-driven information isolation', 'the decline of traditional journalism'
        ],
        answer: 2,
        attribution: '逻辑类(Lo) - 主旨概括：核心是算法造成的"filter bubbles"信息隔离'
      }
    ],
    '过度推断': [
      {
        id: 'lo201', type: 'reading',
        passage: 'A small study of 30 students found that those who ate breakfast scored slightly higher on morning tests.',
        question: 'Which conclusion is most justified by the study?',
        options: [
          'Breakfast guarantees better academic performance',
          'All students should be required to eat breakfast',
          'There may be a link between breakfast and test performance',
          'Skipping breakfast causes academic failure'
        ],
        answer: 2,
        attribution: '逻辑类(Lo) - 过度推断防范：小样本 → 只能说"可能有联系"'
      }
    ]
  },
  S: {
    '嵌套从句': [
      {
        id: 's001', type: 'reading',
        passage: 'The finding that students who consistently review their mistakes, regardless of the subject matter or difficulty level, tend to outperform those who simply move on to new material has important implications for educational practice.',
        question: 'What is the subject of "has important implications"?',
        options: ['students', 'mistakes', 'the finding', 'educational practice'],
        answer: 2,
        attribution: '长难句类(S) - 嵌套从句主干：The finding [that...] has important implications'
      }
    ],
    '倒装结构': [
      {
        id: 's101', type: 'reading',
        question: 'Not until the 20th century ___ widely accepted.',
        options: ['the theory was', 'was the theory', 'did the theory', 'the theory became'], answer: 1,
        attribution: '长难句类(S) - 倒装结构：Not until...开头，主句部分倒装'
      }
    ]
  }
}
