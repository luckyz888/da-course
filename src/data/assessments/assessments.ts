export interface Question {
  id: string;
  text: string;
  type: 'single-choice' | 'multiple-choice' | 'true-false';
  options?: string[];
  correctAnswer: string | string[];
  points: number;
}

export interface Assessment {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  passingScore: number;
  duration: number;
}

export interface UserAnswer {
  questionId: string;
  answer: string | string[];
}

export interface AssessmentResult {
  id: string;
  assessmentId: string;
  userId: string;
  score: number;
  maxScore: number;
  answers: UserAnswer[];
  completedAt: string;
}

const assessments: Assessment[] = [
  {
    id: '1',
    title: 'Python数据分析基础测评',
    description: '测试你对Python数据分析基础知识的掌握程度，包括NumPy、Pandas等核心库的使用',
    duration: 90,
    passingScore: 60,
    questions: [
      ...generateSingleChoiceQuestions('python', 30),
      ...generateMultipleChoiceQuestions('python', 15),
      ...generateTrueFalseQuestions('python', 15)
    ]
  },
  {
    id: '2',
    title: 'Pandas数据处理测评',
    description: '测试你对Pandas数据处理和分析能力的掌握程度',
    duration: 90,
    passingScore: 60,
    questions: [
      ...generateSingleChoiceQuestions('pandas', 30),
      ...generateMultipleChoiceQuestions('pandas', 15),
      ...generateTrueFalseQuestions('pandas', 15)
    ]
  },
  {
    id: '3',
    title: 'NumPy数值计算测评',
    description: '测试你对NumPy数值计算和数组操作的掌握程度',
    duration: 90,
    passingScore: 60,
    questions: [
      ...generateSingleChoiceQuestions('numpy', 30),
      ...generateMultipleChoiceQuestions('numpy', 15),
      ...generateTrueFalseQuestions('numpy', 15)
    ]
  },
  {
    id: '4',
    title: '数据可视化测评',
    description: '测试你对Matplotlib和Seaborn数据可视化的掌握程度',
    duration: 90,
    passingScore: 60,
    questions: [
      ...generateSingleChoiceQuestions('visualization', 30),
      ...generateMultipleChoiceQuestions('visualization', 15),
      ...generateTrueFalseQuestions('visualization', 15)
    ]
  }
];

function generateSingleChoiceQuestions(topic: string, count: number): Question[] {
  const questionBank: Record<string, Question[]> = {
    python: [
      { id: 'sc-py-1', text: 'Python中用于创建虚拟环境的标准库模块是？', type: 'single-choice', options: ['venv', 'virtualenv', 'pipenv', 'conda'], correctAnswer: 'venv', points: 2 },
      { id: 'sc-py-2', text: '以下哪个不是Python的数据类型？', type: 'single-choice', options: ['list', 'tuple', 'array', 'set'], correctAnswer: 'array', points: 2 },
      { id: 'sc-py-3', text: 'Python中用于读取CSV文件最常用的库是？', type: 'single-choice', options: ['csv', 'pandas', 'numpy', 'openpyxl'], correctAnswer: 'pandas', points: 2 },
      { id: 'sc-py-4', text: 'Python中哪个关键字用于定义函数？', type: 'single-choice', options: ['function', 'def', 'func', 'define'], correctAnswer: 'def', points: 2 },
      { id: 'sc-py-5', text: '以下哪个是Python的可变数据类型？', type: 'single-choice', options: ['tuple', 'str', 'list', 'frozenset'], correctAnswer: 'list', points: 2 },
      { id: 'sc-py-6', text: 'Python中用于异常处理的关键字是？', type: 'single-choice', options: ['try-catch', 'try-except', 'catch-throw', 'error-handle'], correctAnswer: 'try-except', points: 2 },
      { id: 'sc-py-7', text: 'Python中列表推导式的语法是？', type: 'single-choice', options: ['[x for x in iterable]', '{x for x in iterable}', '(x for x in iterable)', '<x for x in iterable>'], correctAnswer: '[x for x in iterable]', points: 2 },
      { id: 'sc-py-8', text: 'Python中用于安装第三方包的工具是？', type: 'single-choice', options: ['npm', 'pip', 'gem', 'maven'], correctAnswer: 'pip', points: 2 },
      { id: 'sc-py-9', text: 'Python中哪个函数用于获取列表长度？', type: 'single-choice', options: ['size()', 'length()', 'len()', 'count()'], correctAnswer: 'len()', points: 2 },
      { id: 'sc-py-10', text: 'Python中字典的键可以是以下哪种类型？', type: 'single-choice', options: ['列表', '字典', '不可变类型', '任意类型'], correctAnswer: '不可变类型', points: 2 },
      { id: 'sc-py-11', text: 'Python中用于格式化字符串的新方法是？', type: 'single-choice', options: ['%格式化', 'format()方法', 'f-string', '以上都是'], correctAnswer: 'f-string', points: 2 },
      { id: 'sc-py-12', text: 'Python中哪个装饰器用于定义类方法？', type: 'single-choice', options: ['@staticmethod', '@classmethod', '@property', '@abstractmethod'], correctAnswer: '@classmethod', points: 2 },
      { id: 'sc-py-13', text: 'Python中用于创建生成器的关键字是？', type: 'single-choice', options: ['return', 'yield', 'generate', 'produce'], correctAnswer: 'yield', points: 2 },
      { id: 'sc-py-14', text: 'Python中哪个模块用于处理正则表达式？', type: 'single-choice', options: ['regex', 're', 'regexp', 'pattern'], correctAnswer: 're', points: 2 },
      { id: 'sc-py-15', text: 'Python中用于打开文件的正确方式是？', type: 'single-choice', options: ['file.open()', 'open()', 'File()', 'fopen()'], correctAnswer: 'open()', points: 2 },
      { id: 'sc-py-16', text: 'Python中哪个函数用于将字符串转换为整数？', type: 'single-choice', options: ['strToInt()', 'parseInt()', 'int()', 'to_int()'], correctAnswer: 'int()', points: 2 },
      { id: 'sc-py-17', text: 'Python中用于创建空集合的正确语法是？', type: 'single-choice', options: ['{}', 'set()', '[]', '()'], correctAnswer: 'set()', points: 2 },
      { id: 'sc-py-18', text: 'Python中哪个方法用于向列表末尾添加元素？', type: 'single-choice', options: ['add()', 'append()', 'insert()', 'push()'], correctAnswer: 'append()', points: 2 },
      { id: 'sc-py-19', text: 'Python中用于获取当前工作目录的模块是？', type: 'single-choice', options: ['sys', 'os', 'pathlib', 'directory'], correctAnswer: 'os', points: 2 },
      { id: 'sc-py-20', text: 'Python中哪个运算符用于整数除法？', type: 'single-choice', options: ['/', '//', '%', '**'], correctAnswer: '//', points: 2 },
      { id: 'sc-py-21', text: 'Python中用于创建匿名函数的关键字是？', type: 'single-choice', options: ['lambda', 'anonymous', 'func', 'def'], correctAnswer: 'lambda', points: 2 },
      { id: 'sc-py-22', text: 'Python中哪个方法用于删除字典中的键？', type: 'single-choice', options: ['del', 'remove()', 'pop()', 'delete()'], correctAnswer: 'pop()', points: 2 },
      { id: 'sc-py-23', text: 'Python中用于排序列表的方法是？', type: 'single-choice', options: ['order()', 'sort()', 'arrange()', 'sorted()'], correctAnswer: 'sort()', points: 2 },
      { id: 'sc-py-24', text: 'Python中哪个模块用于处理JSON数据？', type: 'single-choice', options: ['json', 'pickle', 'marshal', 'serialize'], correctAnswer: 'json', points: 2 },
      { id: 'sc-py-25', text: 'Python中用于创建类的关键字是？', type: 'single-choice', options: ['class', 'struct', 'object', 'type'], correctAnswer: 'class', points: 2 },
      { id: 'sc-py-26', text: 'Python中哪个函数用于获取对象类型？', type: 'single-choice', options: ['typeof()', 'type()', 'getType()', 'className()'], correctAnswer: 'type()', points: 2 },
      { id: 'sc-py-27', text: 'Python中用于遍历序列并获取索引的函数是？', type: 'single-choice', options: ['range()', 'enumerate()', 'zip()', 'map()'], correctAnswer: 'enumerate()', points: 2 },
      { id: 'sc-py-28', text: 'Python中哪个方法用于合并两个字典？', type: 'single-choice', options: ['merge()', 'update()', 'combine()', 'extend()'], correctAnswer: 'update()', points: 2 },
      { id: 'sc-py-29', text: 'Python中用于创建不可变集合的类型是？', type: 'single-choice', options: ['set', 'frozenset', 'tuple', 'immutable_set'], correctAnswer: 'frozenset', points: 2 },
      { id: 'sc-py-30', text: 'Python中哪个关键字用于导入模块？', type: 'single-choice', options: ['include', 'import', 'require', 'using'], correctAnswer: 'import', points: 2 },
    ],
    pandas: [
      { id: 'sc-pd-1', text: 'Pandas中用于读取Excel文件的函数是？', type: 'single-choice', options: ['read_excel()', 'read_xlsx()', 'load_excel()', 'import_excel()'], correctAnswer: 'read_excel()', points: 2 },
      { id: 'sc-pd-2', text: 'Pandas中DataFrame的索引默认从几开始？', type: 'single-choice', options: ['0', '1', '-1', '任意值'], correctAnswer: '0', points: 2 },
      { id: 'sc-pd-3', text: 'Pandas中用于查看DataFrame前几行的方法是？', type: 'single-choice', options: ['first()', 'head()', 'top()', 'preview()'], correctAnswer: 'head()', points: 2 },
      { id: 'sc-pd-4', text: 'Pandas中用于获取DataFrame统计摘要的方法是？', type: 'single-choice', options: ['stats()', 'describe()', 'summary()', 'info()'], correctAnswer: 'describe()', points: 2 },
      { id: 'sc-pd-5', text: 'Pandas中用于检测缺失值的方法是？', type: 'single-choice', options: ['isna()', 'isnull()', 'missing()', '以上两个都可以'], correctAnswer: '以上两个都可以', points: 2 },
      { id: 'sc-pd-6', text: 'Pandas中用于按值分组的方法是？', type: 'single-choice', options: ['groupby()', 'group()', 'split()', 'partition()'], correctAnswer: 'groupby()', points: 2 },
      { id: 'sc-pd-7', text: 'Pandas中用于合并DataFrame的函数是？', type: 'single-choice', options: ['concat()', 'merge()', 'join()', '以上都是'], correctAnswer: '以上都是', points: 2 },
      { id: 'sc-pd-8', text: 'Pandas中用于删除缺失值的方法是？', type: 'single-choice', options: ['dropna()', 'fillna()', 'remove_na()', 'clean_na()'], correctAnswer: 'dropna()', points: 2 },
      { id: 'sc-pd-9', text: 'Pandas中用于填充缺失值的方法是？', type: 'single-choice', options: ['dropna()', 'fillna()', 'replace()', 'impute()'], correctAnswer: 'fillna()', points: 2 },
      { id: 'sc-pd-10', text: 'Pandas中用于数据透视表的函数是？', type: 'single-choice', options: ['pivot()', 'pivot_table()', 'crosstab()', '以上都是'], correctAnswer: 'pivot_table()', points: 2 },
      { id: 'sc-pd-11', text: 'Pandas中用于重置索引的方法是？', type: 'single-choice', options: ['reset_index()', 'reindex()', 'set_index()', 'index_reset()'], correctAnswer: 'reset_index()', points: 2 },
      { id: 'sc-pd-12', text: 'Pandas中用于数据排序的方法是？', type: 'single-choice', options: ['sort()', 'sort_values()', 'order()', 'arrange()'], correctAnswer: 'sort_values()', points: 2 },
      { id: 'sc-pd-13', text: 'Pandas中用于获取DataFrame形状的属性是？', type: 'single-choice', options: ['size', 'shape', 'dimensions', 'length'], correctAnswer: 'shape', points: 2 },
      { id: 'sc-pd-14', text: 'Pandas中用于获取列名的方法是？', type: 'single-choice', options: ['columns', 'names', 'headers', 'keys()'], correctAnswer: 'columns', points: 2 },
      { id: 'sc-pd-15', text: 'Pandas中用于删除重复值的方法是？', type: 'single-choice', options: ['unique()', 'drop_duplicates()', 'distinct()', 'remove_duplicates()'], correctAnswer: 'drop_duplicates()', points: 2 },
      { id: 'sc-pd-16', text: 'Pandas中用于数据类型转换的方法是？', type: 'single-choice', options: ['convert()', 'astype()', 'cast()', 'to_type()'], correctAnswer: 'astype()', points: 2 },
      { id: 'sc-pd-17', text: 'Pandas中用于获取唯一值的方法是？', type: 'single-choice', options: ['unique()', 'distinct()', 'nunique()', 'values()'], correctAnswer: 'unique()', points: 2 },
      { id: 'sc-pd-18', text: 'Pandas中用于计算相关系数的方法是？', type: 'single-choice', options: ['corr()', 'correlation()', 'relate()', 'cov()'], correctAnswer: 'corr()', points: 2 },
      { id: 'sc-pd-19', text: 'Pandas中用于应用函数的方法是？', type: 'single-choice', options: ['apply()', 'map()', 'transform()', '以上都是'], correctAnswer: '以上都是', points: 2 },
      { id: 'sc-pd-20', text: 'Pandas中用于时间序列重采样的方法是？', type: 'single-choice', options: ['resample()', 'sample()', 'time_group()', 'period()'], correctAnswer: 'resample()', points: 2 },
      { id: 'sc-pd-21', text: 'Pandas中用于字符串操作的方法在哪个访问器下？', type: 'single-choice', options: ['.str', '.string', '.text', '.char'], correctAnswer: '.str', points: 2 },
      { id: 'sc-pd-22', text: 'Pandas中用于日期时间操作的方法在哪个访问器下？', type: 'single-choice', options: ['.date', '.time', '.dt', '.datetime'], correctAnswer: '.dt', points: 2 },
      { id: 'sc-pd-23', text: 'Pandas中用于将宽格式转换为长格式的函数是？', type: 'single-choice', options: ['melt()', 'pivot()', 'stack()', 'unstack()'], correctAnswer: 'melt()', points: 2 },
      { id: 'sc-pd-24', text: 'Pandas中用于将长格式转换为宽格式的函数是？', type: 'single-choice', options: ['melt()', 'pivot()', 'unstack()', 'spread()'], correctAnswer: 'pivot()', points: 2 },
      { id: 'sc-pd-25', text: 'Pandas中用于计算滚动统计的方法是？', type: 'single-choice', options: ['rolling()', 'moving()', 'slide()', 'window()'], correctAnswer: 'rolling()', points: 2 },
      { id: 'sc-pd-26', text: 'Pandas中用于获取DataFrame信息的方法是？', type: 'single-choice', options: ['info()', 'describe()', 'summary()', 'details()'], correctAnswer: 'info()', points: 2 },
      { id: 'sc-pd-27', text: 'Pandas中用于条件筛选的正确语法是？', type: 'single-choice', options: ['df[condition]', 'df.where(condition)', 'df.filter(condition)', 'df.select(condition)'], correctAnswer: 'df[condition]', points: 2 },
      { id: 'sc-pd-28', text: 'Pandas中用于计算分组统计的方法是？', type: 'single-choice', options: ['agg()', 'aggregate()', 'apply()', '以上都是'], correctAnswer: '以上都是', points: 2 },
      { id: 'sc-pd-29', text: 'Pandas中用于设置显示选项的模块是？', type: 'single-choice', options: ['pd.options', 'pd.settings', 'pd.config', 'pd.display'], correctAnswer: 'pd.options', points: 2 },
      { id: 'sc-pd-30', text: 'Pandas中用于保存DataFrame到CSV的函数是？', type: 'single-choice', options: ['to_csv()', 'save_csv()', 'write_csv()', 'export_csv()'], correctAnswer: 'to_csv()', points: 2 },
    ],
    numpy: [
      { id: 'sc-np-1', text: 'NumPy中用于创建数组的函数是？', type: 'single-choice', options: ['array()', 'create()', 'make()', 'new()'], correctAnswer: 'array()', points: 2 },
      { id: 'sc-np-2', text: 'NumPy数组的数据类型属性是？', type: 'single-choice', options: ['type', 'dtype', 'datatype', 'kind'], correctAnswer: 'dtype', points: 2 },
      { id: 'sc-np-3', text: 'NumPy中用于创建全零数组的函数是？', type: 'single-choice', options: ['zeros()', 'empty()', 'nulls()', 'blank()'], correctAnswer: 'zeros()', points: 2 },
      { id: 'sc-np-4', text: 'NumPy中用于创建全一数组的函数是？', type: 'single-choice', options: ['ones()', 'full()', 'all()', 'unity()'], correctAnswer: 'ones()', points: 2 },
      { id: 'sc-np-5', text: 'NumPy中用于创建等差数列的函数是？', type: 'single-choice', options: ['arange()', 'linspace()', 'logspace()', '以上都是'], correctAnswer: '以上都是', points: 2 },
      { id: 'sc-np-6', text: 'NumPy中用于获取数组形状的属性是？', type: 'single-choice', options: ['shape', 'size', 'dim', 'form'], correctAnswer: 'shape', points: 2 },
      { id: 'sc-np-7', text: 'NumPy中用于改变数组形状的方法是？', type: 'single-choice', options: ['reshape()', 'resize()', 'reform()', 'change()'], correctAnswer: 'reshape()', points: 2 },
      { id: 'sc-np-8', text: 'NumPy中用于数组转置的属性是？', type: 'single-choice', options: ['T', 'transpose()', '转置', '以上两个都可以'], correctAnswer: '以上两个都可以', points: 2 },
      { id: 'sc-np-9', text: 'NumPy中用于矩阵乘法的函数是？', type: 'single-choice', options: ['dot()', 'matmul()', '@运算符', '以上都是'], correctAnswer: '以上都是', points: 2 },
      { id: 'sc-np-10', text: 'NumPy中用于求和的函数是？', type: 'single-choice', options: ['sum()', 'total()', 'add()', 'plus()'], correctAnswer: 'sum()', points: 2 },
      { id: 'sc-np-11', text: 'NumPy中用于求平均值的函数是？', type: 'single-choice', options: ['mean()', 'average()', 'avg()', 'mid()'], correctAnswer: 'mean()', points: 2 },
      { id: 'sc-np-12', text: 'NumPy中用于求标准差的函数是？', type: 'single-choice', options: ['std()', 'var()', 'deviation()', 'sigma()'], correctAnswer: 'std()', points: 2 },
      { id: 'sc-np-13', text: 'NumPy中用于数组拼接的函数是？', type: 'single-choice', options: ['concatenate()', 'stack()', 'hstack()', '以上都是'], correctAnswer: '以上都是', points: 2 },
      { id: 'sc-np-14', text: 'NumPy中用于数组分割的函数是？', type: 'single-choice', options: ['split()', 'divide()', 'partition()', 'cut()'], correctAnswer: 'split()', points: 2 },
      { id: 'sc-np-15', text: 'NumPy中用于生成随机数的模块是？', type: 'single-choice', options: ['random', 'rand', 'numpy.random', 'rng'], correctAnswer: 'random', points: 2 },
      { id: 'sc-np-16', text: 'NumPy中用于创建单位矩阵的函数是？', type: 'single-choice', options: ['eye()', 'identity()', 'I()', '以上两个都可以'], correctAnswer: '以上两个都可以', points: 2 },
      { id: 'sc-np-17', text: 'NumPy中用于数组排序的函数是？', type: 'single-choice', options: ['sort()', 'order()', 'arrange()', 'sorted()'], correctAnswer: 'sort()', points: 2 },
      { id: 'sc-np-18', text: 'NumPy中用于查找最大值索引的函数是？', type: 'single-choice', options: ['argmax()', 'max_index()', 'imax()', 'where_max()'], correctAnswer: 'argmax()', points: 2 },
      { id: 'sc-np-19', text: 'NumPy中用于布尔索引的结果是？', type: 'single-choice', options: ['布尔数组', '索引数组', '满足条件的元素', '原数组'], correctAnswer: '满足条件的元素', points: 2 },
      { id: 'sc-np-20', text: 'NumPy中用于广播的机制适用于？', type: 'single-choice', options: ['不同形状数组的运算', '相同形状数组的运算', '标量与数组的运算', '以上都是'], correctAnswer: '以上都是', points: 2 },
      { id: 'sc-np-21', text: 'NumPy中用于数组复制的函数是？', type: 'single-choice', options: ['copy()', 'clone()', 'duplicate()', 'replicate()'], correctAnswer: 'copy()', points: 2 },
      { id: 'sc-np-22', text: 'NumPy中用于数组扁平化的方法是？', type: 'single-choice', options: ['flatten()', 'ravel()', 'flat()', '以上两个都可以'], correctAnswer: '以上两个都可以', points: 2 },
      { id: 'sc-np-23', text: 'NumPy中用于数组切片的语法是？', type: 'single-choice', options: ['[start:stop:step]', '(start, stop, step)', '{start, stop, step}', '<start, stop, step>'], correctAnswer: '[start:stop:step]', points: 2 },
      { id: 'sc-np-24', text: 'NumPy中用于数组元素类型转换的函数是？', type: 'single-choice', options: ['astype()', 'astype', 'convert()', 'cast()'], correctAnswer: 'astype()', points: 2 },
      { id: 'sc-np-25', text: 'NumPy中用于创建对角矩阵的函数是？', type: 'single-choice', options: ['diag()', 'diagonal()', 'diagflat()', '以上都是'], correctAnswer: 'diag()', points: 2 },
      { id: 'sc-np-26', text: 'NumPy中用于数组元素唯一化的函数是？', type: 'single-choice', options: ['unique()', 'distinct()', 'nunique()', 'dedupe()'], correctAnswer: 'unique()', points: 2 },
      { id: 'sc-np-27', text: 'NumPy中用于数组条件选择的函数是？', type: 'single-choice', options: ['where()', 'select()', 'choose()', 'ifelse()'], correctAnswer: 'where()', points: 2 },
      { id: 'sc-np-28', text: 'NumPy中用于数组统计的函数不包括？', type: 'single-choice', options: ['min()', 'max()', 'mean()', 'length()'], correctAnswer: 'length()', points: 2 },
      { id: 'sc-np-29', text: 'NumPy中用于线性代数运算的模块是？', type: 'single-choice', options: ['linalg', 'linear', 'matrix', 'algebra'], correctAnswer: 'linalg', points: 2 },
      { id: 'sc-np-30', text: 'NumPy中用于保存数组的函数是？', type: 'single-choice', options: ['save()', 'savetxt()', 'savez()', '以上都是'], correctAnswer: '以上都是', points: 2 },
    ],
    visualization: [
      { id: 'sc-viz-1', text: 'Matplotlib中用于绑定当前图形的函数是？', type: 'single-choice', options: ['figure()', 'plot()', 'show()', 'draw()'], correctAnswer: 'figure()', points: 2 },
      { id: 'sc-viz-2', text: 'Matplotlib中用于显示图形的函数是？', type: 'single-choice', options: ['show()', 'display()', 'render()', 'view()'], correctAnswer: 'show()', points: 2 },
      { id: 'sc-viz-3', text: 'Matplotlib中用于设置标题的函数是？', type: 'single-choice', options: ['title()', 'set_title()', 'name()', 'caption()'], correctAnswer: 'title()', points: 2 },
      { id: 'sc-viz-4', text: 'Matplotlib中用于设置x轴标签的函数是？', type: 'single-choice', options: ['xlabel()', 'set_xlabel()', 'x_label()', 'xname()'], correctAnswer: 'xlabel()', points: 2 },
      { id: 'sc-viz-5', text: 'Matplotlib中用于绘制折线图的函数是？', type: 'single-choice', options: ['plot()', 'line()', 'lineplot()', 'draw_line()'], correctAnswer: 'plot()', points: 2 },
      { id: 'sc-viz-6', text: 'Matplotlib中用于绘制散点图的函数是？', type: 'single-choice', options: ['scatter()', 'plot_scatter()', 'points()', 'dot()'], correctAnswer: 'scatter()', points: 2 },
      { id: 'sc-viz-7', text: 'Matplotlib中用于绘制柱状图的函数是？', type: 'single-choice', options: ['bar()', 'barplot()', 'histogram()', 'column()'], correctAnswer: 'bar()', points: 2 },
      { id: 'sc-viz-8', text: 'Matplotlib中用于绘制直方图的函数是？', type: 'single-choice', options: ['hist()', 'histogram()', 'bar()', 'distribution()'], correctAnswer: 'hist()', points: 2 },
      { id: 'sc-viz-9', text: 'Matplotlib中用于绘制饼图的函数是？', type: 'single-choice', options: ['pie()', 'piechart()', 'circle()', 'donut()'], correctAnswer: 'pie()', points: 2 },
      { id: 'sc-viz-10', text: 'Matplotlib中用于绘制箱线图的函数是？', type: 'single-choice', options: ['boxplot()', 'box()', 'whisker()', 'quartile()'], correctAnswer: 'boxplot()', points: 2 },
      { id: 'sc-viz-11', text: 'Matplotlib中用于添加图例的函数是？', type: 'single-choice', options: ['legend()', 'legend', 'add_legend()', 'show_legend()'], correctAnswer: 'legend()', points: 2 },
      { id: 'sc-viz-12', text: 'Matplotlib中用于设置坐标轴范围的函数是？', type: 'single-choice', options: ['xlim(), ylim()', 'set_xlim(), set_ylim()', 'range()', 'axis()'], correctAnswer: 'xlim(), ylim()', points: 2 },
      { id: 'sc-viz-13', text: 'Matplotlib中用于保存图形的函数是？', type: 'single-choice', options: ['savefig()', 'save()', 'export()', 'write()'], correctAnswer: 'savefig()', points: 2 },
      { id: 'sc-viz-14', text: 'Seaborn是基于哪个库构建的？', type: 'single-choice', options: ['Matplotlib', 'Plotly', 'Bokeh', 'Altair'], correctAnswer: 'Matplotlib', points: 2 },
      { id: 'sc-viz-15', text: 'Seaborn中用于绘制热力图的函数是？', type: 'single-choice', options: ['heatmap()', 'heat()', 'hot()', 'thermal()'], correctAnswer: 'heatmap()', points: 2 },
      { id: 'sc-viz-16', text: 'Seaborn中用于绘制小提琴图的函数是？', type: 'single-choice', options: ['violinplot()', 'violin()', 'kernel()', 'density()'], correctAnswer: 'violinplot()', points: 2 },
      { id: 'sc-viz-17', text: 'Seaborn中用于绘制联合分布图的函数是？', type: 'single-choice', options: ['jointplot()', 'joint()', 'combine()', 'pair()'], correctAnswer: 'jointplot()', points: 2 },
      { id: 'sc-viz-18', text: 'Seaborn中用于绘制成对关系的函数是？', type: 'single-choice', options: ['pairplot()', 'pairs()', 'scatter_matrix()', 'relation()'], correctAnswer: 'pairplot()', points: 2 },
      { id: 'sc-viz-19', text: 'Seaborn中用于设置主题样式的函数是？', type: 'single-choice', options: ['set_theme()', 'set_style()', 'set()', '以上都是'], correctAnswer: '以上都是', points: 2 },
      { id: 'sc-viz-20', text: 'Seaborn中用于绘制分类散点图的函数是？', type: 'single-choice', options: ['catplot()', 'stripplot()', 'swarmplot()', '以上都是'], correctAnswer: '以上都是', points: 2 },
      { id: 'sc-viz-21', text: 'Matplotlib中用于创建子图的函数是？', type: 'single-choice', options: ['subplots()', 'subplot()', 'add_subplot()', '以上都是'], correctAnswer: '以上都是', points: 2 },
      { id: 'sc-viz-22', text: 'Matplotlib中用于设置网格的函数是？', type: 'single-choice', options: ['grid()', 'grid(True)', 'show_grid()', 'add_grid()'], correctAnswer: 'grid()', points: 2 },
      { id: 'sc-viz-23', text: 'Seaborn中用于绘制回归图的函数是？', type: 'single-choice', options: ['regplot()', 'lmplot()', 'regression()', '以上两个都可以'], correctAnswer: '以上两个都可以', points: 2 },
      { id: 'sc-viz-24', text: 'Matplotlib中用于绘制填充区域的函数是？', type: 'single-choice', options: ['fill_between()', 'fill()', 'area()', 'region()'], correctAnswer: 'fill_between()', points: 2 },
      { id: 'sc-viz-25', text: 'Seaborn中用于绘制计数图的函数是？', type: 'single-choice', options: ['countplot()', 'barplot()', 'histplot()', 'freqplot()'], correctAnswer: 'countplot()', points: 2 },
      { id: 'sc-viz-26', text: 'Matplotlib中用于绘制等高线图的函数是？', type: 'single-choice', options: ['contour()', 'contourf()', 'contourplot()', '以上两个都可以'], correctAnswer: '以上两个都可以', points: 2 },
      { id: 'sc-viz-27', text: 'Seaborn中用于绘制分布图的函数是？', type: 'single-choice', options: ['distplot()', 'displot()', 'histplot()', '以上都是'], correctAnswer: '以上都是', points: 2 },
      { id: 'sc-viz-28', text: 'Matplotlib中用于设置颜色的参数是？', type: 'single-choice', options: ['color', 'c', 'colormap', '以上都是'], correctAnswer: '以上都是', points: 2 },
      { id: 'sc-viz-29', text: 'Seaborn中用于绘制时间序列图的函数是？', type: 'single-choice', options: ['lineplot()', 'tsplot()', 'timeplot()', 'seriesplot()'], correctAnswer: 'lineplot()', points: 2 },
      { id: 'sc-viz-30', text: 'Matplotlib中用于添加文本注释的函数是？', type: 'single-choice', options: ['text()', 'annotate()', 'add_text()', '以上两个都可以'], correctAnswer: '以上两个都可以', points: 2 },
    ]
  };

  return questionBank[topic]?.slice(0, count) || [];
}

function generateMultipleChoiceQuestions(topic: string, count: number): Question[] {
  const questionBank: Record<string, Question[]> = {
    python: [
      { id: 'mc-py-1', text: '以下哪些是Python的可变数据类型？', type: 'multiple-choice', options: ['list', 'tuple', 'dict', 'set', 'str'], correctAnswer: ['list', 'dict', 'set'], points: 3 },
      { id: 'mc-py-2', text: 'Python中以下哪些是有效的变量名？', type: 'multiple-choice', options: ['_var', '2var', 'var_name', 'var-name', 'varName'], correctAnswer: ['_var', 'var_name', 'varName'], points: 3 },
      { id: 'mc-py-3', text: '以下哪些是Python的内置函数？', type: 'multiple-choice', options: ['print()', 'len()', 'size()', 'range()', 'count()'], correctAnswer: ['print()', 'len()', 'range()'], points: 3 },
      { id: 'mc-py-4', text: 'Python中以下哪些方法可以用于列表？', type: 'multiple-choice', options: ['append()', 'add()', 'extend()', 'insert()', 'push()'], correctAnswer: ['append()', 'extend()', 'insert()'], points: 3 },
      { id: 'mc-py-5', text: '以下哪些是Python的文件打开模式？', type: 'multiple-choice', options: ['r', 'w', 'a', 'rw', 'x'], correctAnswer: ['r', 'w', 'a', 'x'], points: 3 },
      { id: 'mc-py-6', text: 'Python中以下哪些是有效的字典操作？', type: 'multiple-choice', options: ['dict[key] = value', 'dict.add(key, value)', 'dict.update({key: value})', 'dict.pop(key)', 'dict.append(key, value)'], correctAnswer: ['dict[key] = value', 'dict.update({key: value})', 'dict.pop(key)'], points: 3 },
      { id: 'mc-py-7', text: '以下哪些是Python的异常类型？', type: 'multiple-choice', options: ['ValueError', 'TypeError', 'NullError', 'IndexError', 'KeyError'], correctAnswer: ['ValueError', 'TypeError', 'IndexError', 'KeyError'], points: 3 },
      { id: 'mc-py-8', text: 'Python中以下哪些可以用于循环？', type: 'multiple-choice', options: ['for', 'while', 'do-while', 'foreach', 'loop'], correctAnswer: ['for', 'while'], points: 3 },
      { id: 'mc-py-9', text: '以下哪些是Python的字符串方法？', type: 'multiple-choice', options: ['split()', 'join()', 'concat()', 'strip()', 'format()'], correctAnswer: ['split()', 'join()', 'strip()', 'format()'], points: 3 },
      { id: 'mc-py-10', text: 'Python中以下哪些是有效的导入方式？', type: 'multiple-choice', options: ['import module', 'from module import func', 'import module as m', 'using module', 'require module'], correctAnswer: ['import module', 'from module import func', 'import module as m'], points: 3 },
      { id: 'mc-py-11', text: '以下哪些是Python的装饰器用途？', type: 'multiple-choice', options: ['日志记录', '性能测试', '权限验证', '类型转换', '缓存'], correctAnswer: ['日志记录', '性能测试', '权限验证', '缓存'], points: 3 },
      { id: 'mc-py-12', text: 'Python中以下哪些是生成器相关的概念？', type: 'multiple-choice', options: ['yield', 'next()', 'iter()', 'generator', 'async'], correctAnswer: ['yield', 'next()', 'iter()', 'generator'], points: 3 },
      { id: 'mc-py-13', text: '以下哪些是Python的面向对象特性？', type: 'multiple-choice', options: ['继承', '多态', '封装', '重载', '抽象'], correctAnswer: ['继承', '多态', '封装', '抽象'], points: 3 },
      { id: 'mc-py-14', text: 'Python中以下哪些是有效的集合操作？', type: 'multiple-choice', options: ['union()', 'intersection()', 'difference()', 'add()', 'append()'], correctAnswer: ['union()', 'intersection()', 'difference()', 'add()'], points: 3 },
      { id: 'mc-py-15', text: '以下哪些是Python常用的数据分析库？', type: 'multiple-choice', options: ['NumPy', 'Pandas', 'Matplotlib', 'Requests', 'Scikit-learn'], correctAnswer: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'], points: 3 },
    ],
    pandas: [
      { id: 'mc-pd-1', text: 'Pandas中以下哪些是有效的数据结构？', type: 'multiple-choice', options: ['Series', 'DataFrame', 'Panel', 'Array', 'Table'], correctAnswer: ['Series', 'DataFrame', 'Panel'], points: 3 },
      { id: 'mc-pd-2', text: 'Pandas中以下哪些方法可以用于数据清洗？', type: 'multiple-choice', options: ['dropna()', 'fillna()', 'replace()', 'clean()', 'remove()'], correctAnswer: ['dropna()', 'fillna()', 'replace()'], points: 3 },
      { id: 'mc-pd-3', text: '以下哪些是Pandas的数据读取函数？', type: 'multiple-choice', options: ['read_csv()', 'read_excel()', 'read_json()', 'read_sql()', 'read_data()'], correctAnswer: ['read_csv()', 'read_excel()', 'read_json()', 'read_sql()'], points: 3 },
      { id: 'mc-pd-4', text: 'Pandas中以下哪些是有效的聚合函数？', type: 'multiple-choice', options: ['sum()', 'mean()', 'count()', 'aggregate()', 'collect()'], correctAnswer: ['sum()', 'mean()', 'count()', 'aggregate()'], points: 3 },
      { id: 'mc-pd-5', text: '以下哪些方法可以用于DataFrame的索引操作？', type: 'multiple-choice', options: ['loc[]', 'iloc[]', 'ix[]', 'at[]', 'iat[]'], correctAnswer: ['loc[]', 'iloc[]', 'at[]', 'iat[]'], points: 3 },
      { id: 'mc-pd-6', text: 'Pandas中以下哪些是时间序列相关的方法？', type: 'multiple-choice', options: ['resample()', 'shift()', 'rolling()', 'time_group()', 'period()'], correctAnswer: ['resample()', 'shift()', 'rolling()'], points: 3 },
      { id: 'mc-pd-7', text: '以下哪些是Pandas的数据导出函数？', type: 'multiple-choice', options: ['to_csv()', 'to_excel()', 'to_json()', 'to_sql()', 'to_file()'], correctAnswer: ['to_csv()', 'to_excel()', 'to_json()', 'to_sql()'], points: 3 },
      { id: 'mc-pd-8', text: 'Pandas中以下哪些方法可以用于数据合并？', type: 'multiple-choice', options: ['merge()', 'join()', 'concat()', 'combine()', 'append()'], correctAnswer: ['merge()', 'join()', 'concat()', 'append()'], points: 3 },
      { id: 'mc-pd-9', text: '以下哪些是Pandas的统计方法？', type: 'multiple-choice', options: ['describe()', 'info()', 'corr()', 'cov()', 'stats()'], correctAnswer: ['describe()', 'info()', 'corr()', 'cov()'], points: 3 },
      { id: 'mc-pd-10', text: 'Pandas中以下哪些是有效的字符串方法？', type: 'multiple-choice', options: ['str.contains()', 'str.replace()', 'str.split()', 'str.upper()', 'str.concat()'], correctAnswer: ['str.contains()', 'str.replace()', 'str.split()', 'str.upper()'], points: 3 },
      { id: 'mc-pd-11', text: '以下哪些是Pandas处理缺失值的方法？', type: 'multiple-choice', options: ['isna()', 'notna()', 'dropna()', 'fillna()', 'interpolate()'], correctAnswer: ['isna()', 'notna()', 'dropna()', 'fillna()', 'interpolate()'], points: 3 },
      { id: 'mc-pd-12', text: 'Pandas中以下哪些是有效的分组操作？', type: 'multiple-choice', options: ['groupby()', 'agg()', 'transform()', 'filter()', 'partition()'], correctAnswer: ['groupby()', 'agg()', 'transform()', 'filter()'], points: 3 },
      { id: 'mc-pd-13', text: '以下哪些是Pandas的数据类型？', type: 'multiple-choice', options: ['object', 'int64', 'float64', 'datetime64', 'category'], correctAnswer: ['object', 'int64', 'float64', 'datetime64', 'category'], points: 3 },
      { id: 'mc-pd-14', text: 'Pandas中以下哪些是有效的重塑操作？', type: 'multiple-choice', options: ['pivot()', 'melt()', 'stack()', 'unstack()', 'transpose()'], correctAnswer: ['pivot()', 'melt()', 'stack()', 'unstack()', 'transpose()'], points: 3 },
      { id: 'mc-pd-15', text: '以下哪些是Pandas的可视化方法？', type: 'multiple-choice', options: ['plot()', 'hist()', 'scatter()', 'bar()', 'draw()'], correctAnswer: ['plot()', 'hist()', 'scatter()', 'bar()'], points: 3 },
    ],
    numpy: [
      { id: 'mc-np-1', text: 'NumPy中以下哪些是有效的数组创建函数？', type: 'multiple-choice', options: ['array()', 'zeros()', 'ones()', 'empty()', 'create()'], correctAnswer: ['array()', 'zeros()', 'ones()', 'empty()'], points: 3 },
      { id: 'mc-np-2', text: '以下哪些是NumPy的数据类型？', type: 'multiple-choice', options: ['int32', 'float64', 'complex128', 'bool', 'string'], correctAnswer: ['int32', 'float64', 'complex128', 'bool'], points: 3 },
      { id: 'mc-np-3', text: 'NumPy中以下哪些是数组形状相关的属性/方法？', type: 'multiple-choice', options: ['shape', 'size', 'ndim', 'reshape()', 'resize()'], correctAnswer: ['shape', 'size', 'ndim', 'reshape()', 'resize()'], points: 3 },
      { id: 'mc-np-4', text: '以下哪些是NumPy的数学函数？', type: 'multiple-choice', options: ['sin()', 'cos()', 'sqrt()', 'exp()', 'log()'], correctAnswer: ['sin()', 'cos()', 'sqrt()', 'exp()', 'log()'], points: 3 },
      { id: 'mc-np-5', text: 'NumPy中以下哪些是数组拼接函数？', type: 'multiple-choice', options: ['concatenate()', 'stack()', 'hstack()', 'vstack()', 'join()'], correctAnswer: ['concatenate()', 'stack()', 'hstack()', 'vstack()'], points: 3 },
      { id: 'mc-np-6', text: '以下哪些是NumPy的统计函数？', type: 'multiple-choice', options: ['mean()', 'std()', 'var()', 'median()', 'mode()'], correctAnswer: ['mean()', 'std()', 'var()', 'median()'], points: 3 },
      { id: 'mc-np-7', text: 'NumPy中以下哪些是线性代数函数？', type: 'multiple-choice', options: ['dot()', 'matmul()', 'inv()', 'det()', 'eig()'], correctAnswer: ['dot()', 'matmul()', 'inv()', 'det()', 'eig()'], points: 3 },
      { id: 'mc-np-8', text: '以下哪些是NumPy的随机数函数？', type: 'multiple-choice', options: ['rand()', 'randn()', 'randint()', 'random()', 'shuffle()'], correctAnswer: ['rand()', 'randn()', 'randint()', 'random()', 'shuffle()'], points: 3 },
      { id: 'mc-np-9', text: 'NumPy中以下哪些是数组操作函数？', type: 'multiple-choice', options: ['sort()', 'argsort()', 'unique()', 'flip()', 'reverse()'], correctAnswer: ['sort()', 'argsort()', 'unique()', 'flip()'], points: 3 },
      { id: 'mc-np-10', text: '以下哪些是NumPy的广播规则？', type: 'multiple-choice', options: ['维度从右向左比较', '维度大小相等或为1', '缺失维度视为1', '所有数组必须形状相同', '自动扩展维度为1的数组'], correctAnswer: ['维度从右向左比较', '维度大小相等或为1', '缺失维度视为1', '自动扩展维度为1的数组'], points: 3 },
      { id: 'mc-np-11', text: 'NumPy中以下哪些是数组索引方式？', type: 'multiple-choice', options: ['整数索引', '切片索引', '布尔索引', '花式索引', '字符串索引'], correctAnswer: ['整数索引', '切片索引', '布尔索引', '花式索引'], points: 3 },
      { id: 'mc-np-12', text: '以下哪些是NumPy的文件I/O函数？', type: 'multiple-choice', options: ['save()', 'load()', 'savetxt()', 'loadtxt()', 'read()'], correctAnswer: ['save()', 'load()', 'savetxt()', 'loadtxt()'], points: 3 },
      { id: 'mc-np-13', text: 'NumPy中以下哪些是数组变换函数？', type: 'multiple-choice', options: ['transpose()', 'reshape()', 'ravel()', 'flatten()', 'squeeze()'], correctAnswer: ['transpose()', 'reshape()', 'ravel()', 'flatten()', 'squeeze()'], points: 3 },
      { id: 'mc-np-14', text: '以下哪些是NumPy的比较运算符？', type: 'multiple-choice', options: ['==', '!=', '>', '<', '==='], correctAnswer: ['==', '!=', '>', '<'], points: 3 },
      { id: 'mc-np-15', text: 'NumPy中以下哪些是数组计算函数？', type: 'multiple-choice', options: ['sum()', 'prod()', 'cumsum()', 'cumprod()', 'total()'], correctAnswer: ['sum()', 'prod()', 'cumsum()', 'cumprod()'], points: 3 },
    ],
    visualization: [
      { id: 'mc-viz-1', text: 'Matplotlib中以下哪些是有效的绑定类型？', type: 'multiple-choice', options: ['折线图', '散点图', '柱状图', '饼图', '热力图'], correctAnswer: ['折线图', '散点图', '柱状图', '饼图'], points: 3 },
      { id: 'mc-viz-2', text: '以下哪些是Matplotlib的图表元素？', type: 'multiple-choice', options: ['标题', '坐标轴', '图例', '网格', '标签'], correctAnswer: ['标题', '坐标轴', '图例', '网格', '标签'], points: 3 },
      { id: 'mc-viz-3', text: 'Seaborn中以下哪些是分类图函数？', type: 'multiple-choice', options: ['boxplot()', 'violinplot()', 'stripplot()', 'swarmplot()', 'barplot()'], correctAnswer: ['boxplot()', 'violinplot()', 'stripplot()', 'swarmplot()', 'barplot()'], points: 3 },
      { id: 'mc-viz-4', text: '以下哪些是Matplotlib的颜色映射？', type: 'multiple-choice', options: ['viridis', 'plasma', 'inferno', 'magma', 'rainbow'], correctAnswer: ['viridis', 'plasma', 'inferno', 'magma', 'rainbow'], points: 3 },
      { id: 'mc-viz-5', text: 'Seaborn中以下哪些是分布图函数？', type: 'multiple-choice', options: ['histplot()', 'kdeplot()', 'distplot()', 'ecdfplot()', 'rugplot()'], correctAnswer: ['histplot()', 'kdeplot()', 'distplot()', 'ecdfplot()', 'rugplot()'], points: 3 },
      { id: 'mc-viz-6', text: '以下哪些是Matplotlib的子图创建方式？', type: 'multiple-choice', options: ['subplots()', 'subplot()', 'add_subplot()', 'GridSpec', 'subplot2grid()'], correctAnswer: ['subplots()', 'subplot()', 'add_subplot()', 'GridSpec', 'subplot2grid()'], points: 3 },
      { id: 'mc-viz-7', text: 'Seaborn中以下哪些是关系图函数？', type: 'multiple-choice', options: ['scatterplot()', 'lineplot()', 'relplot()', 'pairplot()', 'jointplot()'], correctAnswer: ['scatterplot()', 'lineplot()', 'relplot()'], points: 3 },
      { id: 'mc-viz-8', text: '以下哪些是Matplotlib的3D绑定函数？', type: 'multiple-choice', options: ['plot_surface()', 'scatter3D()', 'plot3D()', 'bar3D()', 'contour3D()'], correctAnswer: ['plot_surface()', 'scatter3D()', 'plot3D()', 'bar3D()', 'contour3D()'], points: 3 },
      { id: 'mc-viz-9', text: 'Seaborn中以下哪些是矩阵图函数？', type: 'multiple-choice', options: ['heatmap()', 'clustermap()', 'pairplot()', 'corrplot()', 'matrixplot()'], correctAnswer: ['heatmap()', 'clustermap()'], points: 3 },
      { id: 'mc-viz-10', text: '以下哪些是Matplotlib的样式设置方法？', type: 'multiple-choice', options: ['plt.style.use()', 'plt.rcParams', 'with plt.style.context()', 'plt.set_style()', 'plt.theme()'], correctAnswer: ['plt.style.use()', 'plt.rcParams', 'with plt.style.context()'], points: 3 },
      { id: 'mc-viz-11', text: 'Seaborn中以下哪些是回归图函数？', type: 'multiple-choice', options: ['regplot()', 'lmplot()', 'residplot()', 'scatterplot()', 'lineplot()'], correctAnswer: ['regplot()', 'lmplot()', 'residplot()'], points: 3 },
      { id: 'mc-viz-12', text: '以下哪些是Matplotlib的坐标轴设置函数？', type: 'multiple-choice', options: ['xlim()', 'ylim()', 'xlabel()', 'ylabel()', 'xticks()'], correctAnswer: ['xlim()', 'ylim()', 'xlabel()', 'ylabel()', 'xticks()'], points: 3 },
      { id: 'mc-viz-13', text: 'Seaborn中以下哪些是可用的主题样式？', type: 'multiple-choice', options: ['darkgrid', 'whitegrid', 'dark', 'white', 'ticks'], correctAnswer: ['darkgrid', 'whitegrid', 'dark', 'white', 'ticks'], points: 3 },
      { id: 'mc-viz-14', text: '以下哪些是Matplotlib的图例位置参数？', type: 'multiple-choice', options: ['best', 'upper right', 'lower left', 'center', 'outside'], correctAnswer: ['best', 'upper right', 'lower left', 'center'], points: 3 },
      { id: 'mc-viz-15', text: 'Seaborn中以下哪些是调色板函数？', type: 'multiple-choice', options: ['color_palette()', 'set_palette()', 'palplot()', 'dark_palette()', 'light_palette()'], correctAnswer: ['color_palette()', 'set_palette()', 'palplot()', 'dark_palette()', 'light_palette()'], points: 3 },
    ]
  };

  return questionBank[topic]?.slice(0, count) || [];
}

function generateTrueFalseQuestions(topic: string, count: number): Question[] {
  const questionBank: Record<string, Question[]> = {
    python: [
      { id: 'tf-py-1', text: 'Python是一种解释型语言。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-py-2', text: 'Python中的列表是有序的可变序列。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-py-3', text: 'Python中的元组是可变的。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-py-4', text: 'Python中的字典键必须是不可变类型。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-py-5', text: 'Python支持多重继承。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-py-6', text: 'Python中的字符串是可变的。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-py-7', text: 'Python中的None等同于0。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-py-8', text: 'Python中的列表推导式比普通循环更高效。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-py-9', text: 'Python中的函数可以有多个返回值。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-py-10', text: 'Python中的全局变量可以在函数内部直接修改。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-py-11', text: 'Python中的lambda函数可以有多个表达式。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-py-12', text: 'Python中的生成器使用yield关键字返回值。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-py-13', text: 'Python中的集合是有序的。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-py-14', text: 'Python中的装饰器可以修改函数的行为。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-py-15', text: 'Python中的with语句用于资源管理。', type: 'true-false', correctAnswer: 'true', points: 2 },
    ],
    pandas: [
      { id: 'tf-pd-1', text: 'Pandas的Series是一维数据结构。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-pd-2', text: 'Pandas的DataFrame可以包含不同数据类型的列。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-pd-3', text: 'Pandas中的loc是基于位置的索引器。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-pd-4', text: 'Pandas中的iloc是基于标签的索引器。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-pd-5', text: 'Pandas的groupby操作返回的是一个分组对象。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-pd-6', text: 'Pandas中的merge函数类似于SQL的JOIN操作。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-pd-7', text: 'Pandas中的dropna默认删除包含任何缺失值的行。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-pd-8', text: 'Pandas的DataFrame索引必须是唯一的。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-pd-9', text: 'Pandas中的apply函数可以应用于行或列。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-pd-10', text: 'Pandas的read_csv函数可以读取网络上的CSV文件。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-pd-11', text: 'Pandas中的pivot_table函数会自动计算聚合值。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-pd-12', text: 'Pandas的Series可以转换为Python列表。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-pd-13', text: 'Pandas中的fillna函数只能用固定值填充。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-pd-14', text: 'Pandas的DataFrame可以直接与NumPy数组进行运算。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-pd-15', text: 'Pandas中的resample函数只能用于时间序列数据。', type: 'true-false', correctAnswer: 'true', points: 2 },
    ],
    numpy: [
      { id: 'tf-np-1', text: 'NumPy数组中的所有元素必须是相同类型。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-np-2', text: 'NumPy数组比Python列表更节省内存。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-np-3', text: 'NumPy数组的索引从1开始。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-np-4', text: 'NumPy支持广播机制进行不同形状数组的运算。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-np-5', text: 'NumPy数组的shape属性返回一个元组。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-np-6', text: 'NumPy中的reshape操作会修改原数组。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-np-7', text: 'NumPy中的copy()创建的是视图而非副本。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-np-8', text: 'NumPy的random模块可以生成各种分布的随机数。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-np-9', text: 'NumPy数组支持布尔索引。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-np-10', text: 'NumPy中的linalg模块用于线性代数运算。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-np-11', text: 'NumPy数组的ndim属性返回元素个数。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-np-12', text: 'NumPy中的concatenate函数可以沿指定轴拼接数组。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-np-13', text: 'NumPy数组可以进行向量化运算。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-np-14', text: 'NumPy中的zeros函数创建的数组元素默认为整数0。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-np-15', text: 'NumPy的dot函数只能用于一维数组。', type: 'true-false', correctAnswer: 'false', points: 2 },
    ],
    visualization: [
      { id: 'tf-viz-1', text: 'Matplotlib是Python最基础的绑图库。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-viz-2', text: 'Seaborn是基于Matplotlib构建的高级绑图库。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-viz-3', text: 'Matplotlib中的figure可以包含多个子图。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-viz-4', text: 'Seaborn的默认样式比Matplotlib更美观。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-viz-5', text: 'Matplotlib中的plt.show()必须在所有绑图命令之后调用。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-viz-6', text: 'Seaborn的heatmap函数可以直接绑定相关系数矩阵。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-viz-7', text: 'Matplotlib只能绑定静态图形。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-viz-8', text: 'Seaborn的pairplot函数会绑定所有数值列的两两关系。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-viz-9', text: 'Matplotlib中的savefig函数支持多种图片格式。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-viz-10', text: 'Seaborn可以与Pandas DataFrame无缝集成。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-viz-11', text: 'Matplotlib中的subplot函数只能创建规则排列的子图。', type: 'true-false', correctAnswer: 'false', points: 2 },
      { id: 'tf-viz-12', text: 'Seaborn的violinplot结合了箱线图和核密度图。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-viz-13', text: 'Matplotlib支持3D绑图。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-viz-14', text: 'Seaborn的regplot函数会自动拟合线性回归模型。', type: 'true-false', correctAnswer: 'true', points: 2 },
      { id: 'tf-viz-15', text: 'Matplotlib的legend函数必须在绑图之后调用。', type: 'true-false', correctAnswer: 'true', points: 2 },
    ]
  };

  return questionBank[topic]?.slice(0, count) || [];
}

export default assessments;
