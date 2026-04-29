import { loadPyodide } from 'pyodide';

let pyodide: any = null;

export async function initPyodide() {
  if (pyodide) return pyodide;
  
  pyodide = await loadPyodide({
    indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/'
  });
  
  await pyodide.loadPackage([
    'pandas', 'numpy', 'matplotlib', 'seaborn', 'scikit-learn', 'mlxtend'
  ]);
  
  pyodide.runPython(`
    import matplotlib.pyplot as plt
    plt.rcParams['font.sans-serif'] = ['WenQuanYi Zen Hei', 'SimHei', 'DejaVu Sans']
    plt.rcParams['axes.unicode_minus'] = False
    plt.ioff()
  `);
  
  return pyodide;
}

export async function runPythonCode(code: string) {
  const py = await initPyodide();
  try {
    const result = await py.runPythonAsync(code);
    return { success: true, result, error: null };
  } catch (error: any) {
    return { success: false, result: null, error: error.message };
  }
}

export async function generateDataset(projectId: string) {
  const py = await initPyodide();
  
  const datasetCode: Record<string, string> = {
    'project-1': `
import pandas as pd
import numpy as np

data = {
    '日期': pd.date_range(start='2024-01-01', periods=30, freq='D'),
    '销售额': np.random.randint(1000, 5000, size=30),
    '订单数': np.random.randint(20, 100, size=30),
    '客单价': np.random.randint(50, 200, size=30)
}
df = pd.DataFrame(data)
df.to_csv('sales_data.csv', index=False, encoding='utf-8-sig')
print('数据集生成成功：sales_data.csv')
df.head()
    `.trim(),
    'project-2': `
import pandas as pd
import numpy as np

data = {
    '用户ID': range(1, 101),
    '注册日期': pd.date_range(start='2024-01-01', periods=100, freq='D'),
    '年龄': np.random.randint(18, 60, size=100),
    '性别': np.random.choice(['男', '女'], size=100),
    '地区': np.random.choice(['华东', '华北', '华南', '西南'], size=100),
    '消费金额': np.random.randint(100, 5000, size=100)
}
df = pd.DataFrame(data)
df.to_csv('user_data.csv', index=False, encoding='utf-8-sig')
print('数据集生成成功：user_data.csv')
df.head()
    `.trim(),
    'project-3': `
import pandas as pd
import numpy as np

data = {
    '产品ID': [f'P{str(i).zfill(3)}' for i in range(1, 51)],
    '类别': np.random.choice(['电子产品', '服装', '食品', '家居'], size=50),
    '单价': np.random.randint(50, 2000, size=50),
    '销量': np.random.randint(10, 500, size=50),
    '评分': np.round(np.random.uniform(3.5, 5.0, size=50), 1)
}
df = pd.DataFrame(data)
df.to_csv('product_data.csv', index=False, encoding='utf-8-sig')
print('数据集生成成功：product_data.csv')
df.head()
    `.trim(),
    'project-4': `
import pandas as pd
import numpy as np

data = {
    '日期': pd.date_range(start='2024-01-01', periods=90, freq='D'),
    '渠道': np.random.choice(['线上', '线下', '电商平台'], size=90),
    '访问量': np.random.randint(1000, 10000, size=90),
    '转化率': np.round(np.random.uniform(2, 15, size=90), 2),
    '广告投入': np.random.randint(500, 5000, size=90)
}
df = pd.DataFrame(data)
df.to_csv('marketing_data.csv', index=False, encoding='utf-8-sig')
print('数据集生成成功：marketing_data.csv')
df.head()
    `.trim(),
    'project-5': `
import pandas as pd
import numpy as np

data = {
    '员工ID': [f'E{str(i).zfill(4)}' for i in range(1, 101)],
    '部门': np.random.choice(['销售部', '研发部', '人力资源', '财务部'], size=100),
    '入职日期': pd.date_range(start='2020-01-01', periods=100, freq='M'),
    '薪资': np.random.randint(5000, 25000, size=100),
    '绩效评分': np.round(np.random.uniform(60, 100, size=100), 1),
    '加班小时': np.random.randint(0, 20, size=100)
}
df = pd.DataFrame(data)
df.to_csv('employee_data.csv', index=False, encoding='utf-8-sig')
print('数据集生成成功：employee_data.csv')
df.head()
    `.trim()
  };
  
  const code = datasetCode[projectId] || datasetCode['project-1'];
  return await runPythonCode(code);
}