export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: '入门' | '基础' | '进阶' | '高级';
  category: string;
  estimatedTime: string;
  objectives: string[];
  tasks: Task[];
  templateCode: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  hints: string[];
  validationCode?: string;
}

export const projects: Project[] = [
  {
    id: 'project-1',
    title: '销售数据基础分析',
    description: '学习使用pandas进行基础数据读取、清洗和统计分析，掌握数据探索的基本流程。',
    difficulty: '入门',
    category: '数据探索',
    estimatedTime: '45分钟',
    objectives: [
      '掌握pandas数据读取方法',
      '学会数据清洗技巧',
      '了解基本统计分析方法'
    ],
    tasks: [
      {
        id: 'task-1-1',
        title: '读取销售数据',
        description: '使用pandas读取CSV文件，查看数据的基本结构。',
        hints: [
          '使用pd.read_csv()读取文件',
          '使用df.head()查看前几行数据',
          '使用df.info()了解数据类型'
        ]
      },
      {
        id: 'task-1-2',
        title: '数据清洗',
        description: '处理缺失值和异常值，确保数据质量。',
        hints: [
          '使用df.isnull().sum()检查缺失值',
          '使用df.dropna()或df.fillna()处理缺失值',
          '使用describe()查看数据统计信息'
        ]
      },
      {
        id: 'task-1-3',
        title: '销售统计分析',
        description: '计算总销售额、平均订单数、最高客单价等关键指标。',
        hints: [
          '使用sum()计算总和',
          '使用mean()计算平均值',
          '使用max()找到最大值'
        ]
      }
    ],
    templateCode: `import pandas as pd
import numpy as np

# 读取销售数据
df = pd.read_csv('sales_data.csv')

# 查看数据基本信息
print("数据基本信息:")
print(df.info())

# 查看前5行数据
print("\\n前5行数据:")
print(df.head())

# 数据清洗 - 检查缺失值
print("\\n缺失值统计:")
print(df.isnull().sum())

# 计算销售统计指标
total_sales = df['销售额'].sum()
avg_orders = df['订单数'].mean()
max_unit_price = df['客单价'].max()

print(f"\\n总销售额: {total_sales}")
print(f"平均订单数: {avg_orders:.2f}")
print(f"最高客单价: {max_unit_price}")`
  },
  {
    id: 'project-2',
    title: '用户画像分析',
    description: '通过用户数据构建用户画像，分析用户特征和行为模式。',
    difficulty: '入门',
    category: '用户分析',
    estimatedTime: '60分钟',
    objectives: [
      '掌握数据分组聚合技巧',
      '学会绘制用户分布图表',
      '分析用户消费行为'
    ],
    tasks: [
      {
        id: 'task-2-1',
        title: '用户年龄分布',
        description: '分析不同年龄段的用户数量分布。',
        hints: [
          '使用groupby()按年龄分组',
          '使用value_counts()统计数量',
          '可以使用matplotlib绘制直方图'
        ]
      },
      {
        id: 'task-2-2',
        title: '地区消费分析',
        description: '比较不同地区用户的消费金额差异。',
        hints: [
          '使用groupby()按地区分组',
          '使用agg()进行聚合计算',
          '计算每个地区的平均消费'
        ]
      },
      {
        id: 'task-2-3',
        title: '性别比例分析',
        description: '分析男女用户比例和消费差异。',
        hints: [
          '使用value_counts()计算性别比例',
          '使用pivot_table()进行交叉分析',
          '比较不同性别的平均消费'
        ]
      }
    ],
    templateCode: `import pandas as pd
import matplotlib.pyplot as plt

# 读取用户数据
df = pd.read_csv('user_data.csv')

# 用户年龄分布
print("用户年龄分布:")
age_dist = df['年龄'].value_counts().sort_index()
print(age_dist)

# 绘制年龄分布直方图
plt.figure(figsize=(10, 6))
plt.hist(df['年龄'], bins=10, edgecolor='black')
plt.title('用户年龄分布')
plt.xlabel('年龄')
plt.ylabel('人数')
plt.show()

# 地区消费分析
print("\\n各地区平均消费:")
region_consume = df.groupby('地区')['消费金额'].mean().round(2)
print(region_consume)

# 性别比例分析
print("\\n性别比例:")
gender_ratio = df['性别'].value_counts(normalize=True) * 100
print(gender_ratio.round(1))`
  },
  {
    id: 'project-3',
    title: '产品销售分析',
    description: '分析产品销售数据，找出畅销产品和潜力产品。',
    difficulty: '基础',
    category: '产品分析',
    estimatedTime: '60分钟',
    objectives: [
      '掌握产品分类分析',
      '学会计算销售额和利润率',
      '识别畅销产品'
    ],
    tasks: [
      {
        id: 'task-3-1',
        title: '产品类别销售排行',
        description: '按类别统计销售额，找出最畅销的产品类别。',
        hints: [
          '计算每个产品的销售额 = 单价 * 销量',
          '按类别分组求和',
          '排序找出Top类别'
        ]
      },
      {
        id: 'task-3-2',
        title: '产品评分与销量关系',
        description: '分析产品评分与销量之间的关系。',
        hints: [
          '使用corr()计算相关系数',
          '绘制散点图观察趋势',
          '分析高分产品是否销量更高'
        ]
      },
      {
        id: 'task-3-3',
        title: '库存预警分析',
        description: '识别低库存产品，提出补货建议。',
        hints: [
          '设置库存阈值',
          '筛选库存低于阈值的产品',
          '按类别汇总需要补货的产品'
        ]
      }
    ],
    templateCode: `import pandas as pd
import matplotlib.pyplot as plt

# 读取产品数据
df = pd.read_csv('product_data.csv')

# 计算销售额
df['销售额'] = df['单价'] * df['销量']

# 产品类别销售排行
category_sales = df.groupby('类别')['销售额'].sum().sort_values(ascending=False)
print("各类别销售额排行:")
print(category_sales)

# 绘制类别销售对比图
plt.figure(figsize=(10, 6))
category_sales.plot(kind='bar', color='skyblue')
plt.title('各类别销售额对比')
plt.xlabel('类别')
plt.ylabel('销售额')
plt.xticks(rotation=45)
plt.show()

# 产品评分与销量关系
correlation = df['评分'].corr(df['销量'])
print(f"\\n评分与销量相关系数: {correlation:.2f}")

# 绘制散点图
plt.figure(figsize=(10, 6))
plt.scatter(df['评分'], df['销量'], alpha=0.6)
plt.title('产品评分与销量关系')
plt.xlabel('评分')
plt.ylabel('销量')
plt.show()`
  },
  {
    id: 'project-4',
    title: '营销渠道效果分析',
    description: '评估不同营销渠道的效果，优化广告投放策略。',
    difficulty: '基础',
    category: '营销分析',
    estimatedTime: '75分钟',
    objectives: [
      '掌握渠道效果评估方法',
      '学会计算ROI指标',
      '优化广告投放策略'
    ],
    tasks: [
      {
        id: 'task-4-1',
        title: '渠道流量分析',
        description: '分析各渠道的访问量趋势和占比。',
        hints: [
          '按渠道分组统计总访问量',
          '计算各渠道占比',
          '绘制饼图展示分布'
        ]
      },
      {
        id: 'task-4-2',
        title: '转化率分析',
        description: '比较不同渠道的转化率差异。',
        hints: [
          '计算各渠道平均转化率',
          '分析转化率与广告投入的关系',
          '找出高效转化渠道'
        ]
      },
      {
        id: 'task-4-3',
        title: 'ROI计算',
        description: '计算各渠道的投资回报率，优化投放策略。',
        hints: [
          'ROI = (收益 - 投入) / 投入 * 100%',
          '按渠道计算ROI',
          '提出资源分配建议'
        ]
      }
    ],
    templateCode: `import pandas as pd
import matplotlib.pyplot as plt

# 读取营销数据
df = pd.read_csv('marketing_data.csv')

# 渠道流量分析
channel_visits = df.groupby('渠道')['访问量'].sum().sort_values(ascending=False)
print("各渠道总访问量:")
print(channel_visits)

# 绘制渠道访问量饼图
plt.figure(figsize=(8, 8))
channel_visits.plot(kind='pie', autopct='%1.1f%%', startangle=90)
plt.title('各渠道访问量占比')
plt.ylabel('')
plt.show()

# 转化率分析
channel_conversion = df.groupby('渠道')['转化率'].mean().round(2)
print("\\n各渠道平均转化率:")
print(channel_conversion)

# ROI计算（假设转化价值为访问量 * 转化率 * 平均客单价100元）
df['收益'] = df['访问量'] * df['转化率'] / 100 * 100
df['ROI'] = (df['收益'] - df['广告投入']) / df['广告投入'] * 100

channel_roi = df.groupby('渠道')['ROI'].mean().round(2)
print("\\n各渠道平均ROI:")
print(channel_roi)`
  },
  {
    id: 'project-5',
    title: '员工绩效分析',
    description: '分析员工绩效数据，识别高绩效员工特征。',
    difficulty: '进阶',
    category: '人力资源',
    estimatedTime: '75分钟',
    objectives: [
      '掌握绩效评估方法',
      '分析薪资与绩效关系',
      '识别优秀员工特征'
    ],
    tasks: [
      {
        id: 'task-5-1',
        title: '部门绩效对比',
        description: '比较不同部门的整体绩效水平。',
        hints: [
          '按部门分组计算平均绩效',
          '绘制柱状图对比',
          '分析差异原因'
        ]
      },
      {
        id: 'task-5-2',
        title: '薪资与绩效相关性',
        description: '分析薪资水平与绩效评分的关系。',
        hints: [
          '计算相关系数',
          '绘制散点图',
          '分析是否存在绩效工资倒挂'
        ]
      },
      {
        id: 'task-5-3',
        title: '加班与绩效关系',
        description: '分析加班时间与绩效的关系。',
        hints: [
          '计算相关系数',
          '分组分析不同加班时长的绩效',
          '评估加班效率'
        ]
      }
    ],
    templateCode: `import pandas as pd
import matplotlib.pyplot as plt

# 读取员工数据
df = pd.read_csv('employee_data.csv')

# 部门绩效对比
dept_performance = df.groupby('部门')['绩效评分'].mean().round(2).sort_values(ascending=False)
print("各部门平均绩效评分:")
print(dept_performance)

# 绘制部门绩效对比图
plt.figure(figsize=(10, 6))
dept_performance.plot(kind='bar', color='orange')
plt.title('各部门平均绩效评分')
plt.xlabel('部门')
plt.ylabel('绩效评分')
plt.xticks(rotation=45)
plt.show()

# 薪资与绩效相关性
corr_salary_perf = df['薪资'].corr(df['绩效评分'])
print(f"\\n薪资与绩效相关系数: {corr_salary_perf:.2f}")

# 绘制薪资与绩效散点图
plt.figure(figsize=(10, 6))
plt.scatter(df['薪资'], df['绩效评分'], alpha=0.6)
plt.title('薪资与绩效关系')
plt.xlabel('薪资')
plt.ylabel('绩效评分')
plt.show()

# 加班与绩效关系
corr_overtime_perf = df['加班小时'].corr(df['绩效评分'])
print(f"\\n加班小时与绩效相关系数: {corr_overtime_perf:.2f}")`
  },
  {
    id: 'project-6',
    title: '电商用户行为分析',
    description: '分析电商平台用户行为数据，优化用户体验。',
    difficulty: '进阶',
    category: '用户分析',
    estimatedTime: '90分钟',
    objectives: [
      '分析用户行为漏斗',
      '识别流失用户特征',
      '提出优化建议'
    ],
    tasks: [
      {
        id: 'task-6-1',
        title: '用户行为漏斗分析',
        description: '分析用户从浏览到购买的转化漏斗。',
        hints: [
          '统计各环节用户数',
          '计算转化率',
          '绘制漏斗图'
        ]
      },
      {
        id: 'task-6-2',
        title: '用户留存分析',
        description: '分析用户留存率和流失率。',
        hints: [
          '计算次日留存、7日留存',
          '分析留存用户特征',
          '识别流失原因'
        ]
      },
      {
        id: 'task-6-3',
        title: '购物篮分析',
        description: '分析用户购买商品的关联性。',
        hints: [
          '使用关联规则分析',
          '找出经常一起购买的商品',
          '提出捆绑销售建议'
        ]
      }
    ],
    templateCode: `import pandas as pd
import matplotlib.pyplot as plt

# 模拟电商用户行为数据
data = {
    '用户ID': range(1, 1001),
    '浏览次数': np.random.randint(1, 50, size=1000),
    '加购次数': np.random.randint(0, 20, size=1000),
    '下单次数': np.random.randint(0, 10, size=1000),
    '购买金额': np.random.randint(0, 2000, size=1000)
}
df = pd.DataFrame(data)

# 用户行为漏斗分析
total_users = len(df)
view_users = len(df[df['浏览次数'] > 0])
cart_users = len(df[df['加购次数'] > 0])
order_users = len(df[df['下单次数'] > 0])

funnel_data = pd.DataFrame({
    '环节': ['访问', '浏览', '加购', '下单'],
    '用户数': [total_users, view_users, cart_users, order_users],
    '转化率': [100, 
               view_users/total_users*100, 
               cart_users/view_users*100, 
               order_users/cart_users*100]
})

print("用户行为漏斗数据:")
print(funnel_data.round(2))

# 绘制漏斗图
plt.figure(figsize=(8, 6))
plt.bar(funnel_data['环节'], funnel_data['转化率'], color=['blue', 'green', 'orange', 'red'])
plt.title('用户行为转化漏斗')
plt.xlabel('环节')
plt.ylabel('转化率(%)')
plt.show()`
  },
  {
    id: 'project-7',
    title: '销售预测分析',
    description: '使用时间序列分析预测未来销售趋势。',
    difficulty: '进阶',
    category: '预测分析',
    estimatedTime: '90分钟',
    objectives: [
      '掌握时间序列分析方法',
      '学会使用移动平均预测',
      '评估预测准确性'
    ],
    tasks: [
      {
        id: 'task-7-1',
        title: '销售趋势可视化',
        description: '分析历史销售数据的趋势特征。',
        hints: [
          '将日期转换为datetime类型',
          '绘制时间序列折线图',
          '识别周期性和趋势'
        ]
      },
      {
        id: 'task-7-2',
        title: '移动平均预测',
        description: '使用移动平均法预测未来销售额。',
        hints: [
          '计算7日、14日移动平均',
          '使用移动平均预测下一期值',
          '评估预测误差'
        ]
      },
      {
        id: 'task-7-3',
        title: '销售预测评估',
        description: '评估预测模型的准确性。',
        hints: [
          '计算MAE、MSE、RMSE指标',
          '分析预测误差分布',
          '优化预测模型'
        ]
      }
    ],
    templateCode: `import pandas as pd
import matplotlib.pyplot as plt

# 读取销售数据
df = pd.read_csv('sales_data.csv')

# 将日期转换为datetime类型
df['日期'] = pd.to_datetime(df['日期'])
df = df.set_index('日期')

# 销售趋势可视化
plt.figure(figsize=(12, 6))
plt.plot(df['销售额'], label='每日销售额')
plt.title('销售趋势')
plt.xlabel('日期')
plt.ylabel('销售额')
plt.legend()
plt.show()

# 移动平均预测
df['7日平均'] = df['销售额'].rolling(window=7).mean()
df['14日平均'] = df['销售额'].rolling(window=14).mean()

plt.figure(figsize=(12, 6))
plt.plot(df['销售额'], label='每日销售额')
plt.plot(df['7日平均'], label='7日移动平均')
plt.plot(df['14日平均'], label='14日移动平均')
plt.title('销售趋势与移动平均')
plt.xlabel('日期')
plt.ylabel('销售额')
plt.legend()
plt.show()

# 预测下一期销售额
last_7day_avg = df['7日平均'].iloc[-1]
print(f"下一期预测销售额(7日平均): {last_7day_avg:.2f}")`
  },
  {
    id: 'project-8',
    title: '客户分群分析',
    description: '使用聚类分析对客户进行分群，实现精准营销。',
    difficulty: '高级',
    category: '用户分析',
    estimatedTime: '120分钟',
    objectives: [
      '掌握K-Means聚类算法',
      '学会客户分群方法',
      '制定差异化营销策略'
    ],
    tasks: [
      {
        id: 'task-8-1',
        title: '数据预处理',
        description: '准备用于聚类的特征数据。',
        hints: [
          '选择关键特征（消费金额、购买频率、最近购买时间）',
          '数据标准化',
          '处理异常值'
        ]
      },
      {
        id: 'task-8-2',
        title: 'K-Means聚类',
        description: '使用K-Means算法对客户进行分群。',
        hints: [
          '使用sklearn的KMeans',
          '选择合适的K值',
          '分析各群体特征'
        ]
      },
      {
        id: 'task-8-3',
        title: '客户画像分析',
        description: '分析各客户群体的特征和价值。',
        hints: [
          '计算各群体的统计特征',
          '为每个群体命名',
          '制定针对性策略'
        ]
      }
    ],
    templateCode: `import pandas as pd
import numpy as np
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
import matplotlib.pyplot as plt

# 读取用户数据
df = pd.read_csv('user_data.csv')

# 选择聚类特征
features = df[['消费金额', '年龄']]

# 数据标准化
scaler = StandardScaler()
scaled_features = scaler.fit_transform(features)

# 使用K-Means聚类
kmeans = KMeans(n_clusters=4, random_state=42)
df['群组'] = kmeans.fit_predict(scaled_features)

# 分析各群组特征
group_analysis = df.groupby('群组').agg({
    '消费金额': ['mean', 'max', 'min'],
    '年龄': ['mean'],
    '用户ID': 'count'
}).round(2)

print("各群组特征分析:")
print(group_analysis)

# 可视化聚类结果
plt.figure(figsize=(10, 6))
scatter = plt.scatter(df['年龄'], df['消费金额'], c=df['群组'], cmap='viridis')
plt.title('客户分群结果')
plt.xlabel('年龄')
plt.ylabel('消费金额')
plt.legend(handles=scatter.legend_elements()[0], labels=['群组0', '群组1', '群组2', '群组3'])
plt.show()`
  },
  {
    id: 'project-9',
    title: 'AB测试分析',
    description: '分析AB测试结果，评估不同方案的效果差异。',
    difficulty: '高级',
    category: '实验分析',
    estimatedTime: '120分钟',
    objectives: [
      '掌握假设检验方法',
      '学会分析AB测试数据',
      '做出数据驱动决策'
    ],
    tasks: [
      {
        id: 'task-9-1',
        title: '数据准备',
        description: '整理AB测试数据，计算关键指标。',
        hints: [
          '计算对照组和实验组的转化率',
          '统计样本量',
          '检查数据质量'
        ]
      },
      {
        id: 'task-9-2',
        title: '假设检验',
        description: '使用统计方法检验两组数据是否存在显著差异。',
        hints: [
          '使用卡方检验或Z检验',
          '计算p值',
          '判断是否拒绝原假设'
        ]
      },
      {
        id: 'task-9-3',
        title: '结果解读',
        description: '解读AB测试结果，提出业务建议。',
        hints: [
          '分析效果提升幅度',
          '计算置信区间',
          '评估实际业务价值'
        ]
      }
    ],
    templateCode: `import pandas as pd
import numpy as np
from scipy import stats

# 模拟AB测试数据
np.random.seed(42)
control_data = pd.DataFrame({
    '组别': '对照组',
    '用户数': [1000],
    '转化数': [120]
})
test_data = pd.DataFrame({
    '组别': '实验组',
    '用户数': [1000],
    '转化数': [150]
})

# 计算转化率
control_data['转化率'] = control_data['转化数'] / control_data['用户数'] * 100
test_data['转化率'] = test_data['转化数'] / test_data['用户数'] * 100

print("AB测试数据:")
print(pd.concat([control_data, test_data]))

# 卡方检验
contingency_table = np.array([
    [control_data['转化数'][0], control_data['用户数'][0] - control_data['转化数'][0]],
    [test_data['转化数'][0], test_data['用户数'][0] - test_data['转化数'][0]]
])

chi2, p_value, _, _ = stats.chi2_contingency(contingency_table)
print(f"\\n卡方值: {chi2:.4f}")
print(f"p值: {p_value:.4f}")

# 结果解读
if p_value < 0.05:
    lift = (test_data['转化率'][0] - control_data['转化率'][0]) / control_data['转化率'][0] * 100
    print(f"\\n🎉 实验结果显著！实验组转化率提升 {lift:.2f}%")
else:
    print("\\n实验结果不显著，建议继续测试或调整方案")`
  },
  {
    id: 'project-10',
    title: '流失预测模型',
    description: '构建机器学习模型预测用户流失风险。',
    difficulty: '高级',
    category: '预测分析',
    estimatedTime: '150分钟',
    objectives: [
      '掌握分类算法',
      '学会特征工程',
      '评估模型性能'
    ],
    tasks: [
      {
        id: 'task-10-1',
        title: '特征工程',
        description: '提取和选择用于预测的特征。',
        hints: [
          '创建用户行为特征',
          '处理类别变量',
          '特征选择'
        ]
      },
      {
        id: 'task-10-2',
        title: '模型训练',
        description: '使用分类算法训练流失预测模型。',
        hints: [
          '划分训练集和测试集',
          '使用逻辑回归或随机森林',
          '模型训练和调参'
        ]
      },
      {
        id: 'task-10-3',
        title: '模型评估',
        description: '评估模型性能，输出预测结果。',
        hints: [
          '计算准确率、精确率、召回率',
          '绘制ROC曲线',
          '分析特征重要性'
        ]
      }
    ],
    templateCode: `import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report, roc_auc_score
import matplotlib.pyplot as plt

# 模拟用户流失数据
np.random.seed(42)
data = {
    '使用天数': np.random.randint(1, 365, size=1000),
    '最近活跃天数': np.random.randint(0, 30, size=1000),
    '消费次数': np.random.randint(0, 50, size=1000),
    '消费金额': np.random.randint(0, 5000, size=1000),
    '是否流失': np.random.choice([0, 1], size=1000, p=[0.7, 0.3])
}
df = pd.DataFrame(data)

# 划分特征和标签
X = df.drop('是否流失', axis=1)
y = df['是否流失']

# 划分训练集和测试集
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 训练随机森林模型
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# 预测
y_pred = model.predict(X_test)
y_prob = model.predict_proba(X_test)[:, 1]

# 评估模型
accuracy = accuracy_score(y_test, y_pred)
auc = roc_auc_score(y_test, y_prob)

print(f"准确率: {accuracy:.4f}")
print(f"AUC: {auc:.4f}")
print("\\n分类报告:")
print(classification_report(y_test, y_pred))

# 特征重要性
feature_importance = pd.DataFrame({
    '特征': X.columns,
    '重要性': model.feature_importances_
}).sort_values('重要性', ascending=False)

print("\\n特征重要性:")
print(feature_importance)`
  }
];

export const getProjectById = (id: string): Project | undefined => {
  return projects.find(p => p.id === id);
};

export const getProjectsByCategory = (category: string): Project[] => {
  return projects.filter(p => p.category === category);
};

export const getProjectsByDifficulty = (difficulty: string): Project[] => {
  return projects.filter(p => p.difficulty === difficulty);
};