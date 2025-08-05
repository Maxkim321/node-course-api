# 安装项目

```js
npm i -g express-generator@4
```

```js
express --no-view (不要视图，只有api),名字
```

# 检查端口号

```js
netstat -ano | findstr :3306
```

# nodemon

```js
npm install -g nodemon
```

1. 在package.json中将node改成nodemon
2. 在每次node xxx.js时候改成nodemon xxx.js

![image-20250728152752938](C:\Users\Maxkim\AppData\Roaming\Typora\typora-user-images\image-20250728152752938.png)

# docker相关

## docker desktop的配置

*在setting中的Docker Engine中增加 "registry-mirrors"后面的阿里云镜像增加速度 *

```js
{
  "builder": {
    "gc": {
      "defaultKeepStorage": "20GB",
      "enabled": true
    }
  },
  "experimental": false,
   "registry-mirrors": [
    "https://docker.1ms.run"
  ]
}
```

## 项目中的配置

**在项目的根目录创建docker-compose.yml文件 增加配置如下：**

```js
services:
  mysql:          # 服务名称
    image: mysql:8.3.0  # Docker镜像及版本
    command:       # 启动命令参数
      --default-authentication-plugin=mysql_native_password
      --character-set-server=utf8mb4
      --collation-server=utf8mb4_general_ci
    environment:   # 环境变量
      - MYSQL_ROOT_PASSWORD=clwy1234
      - MYSQL_LOWER_CASE_TABLE_NAMES=0
    ports:         # 端口映射
      - "3306:3306"
    volumes:       # 数据卷挂载
      - ./data/mysql:/var/lib/mysql

```

## 相关指令

**服务重启**

```js
docker-compose up -d 
```

**停止up指令所启动的容器，并移除网络**

```js
docker-compose down
```

**查看正在运行的服务**

```js
docker-compose ps
```

**启动/关闭已经存在的服务容器**

```js
docker-compose start/stop <服务名>
```

**up启动后检查容器是否运行** =>若运行就可以用可视化软件查看 

```js
docker container ls
```

**下一次启动容器**

```js
docker-compose start mysql
```



# navicat配置

字符集：utf8mb4

排序规则：utf8mb4-general-ci



# sequelize ORM

类似于中间桥梁去控制mysql数据库

**安装sequelize**

```js
npm i -g sequelize-cli
```

**安装mysql2**

```js
npm i sequelize mysql2
```

**初始化**

```js
sequelize init
```

| 文件或目录         | 说明           |
| :----------------- | :------------- |
| config/config.json | 数据库连接配置 |
| migrations         | 迁移文件       |
| models             | 模型文件       |
| seeders            | 种子文件       |

- **config**：是配置的意思，这里放的也就是`sequelize`所需要的连接数据库的配置文件。
- **migrations**：是迁移的意思，如果你需要对数据库做新增表、修改字段、删除表等等操作，就需要在这里添加迁移文件了。而不是像以前那样，使用客户端软件来直接操作数据库。
- **models**：这里面存放的是模型文件，当我们使用`sequelize`来执行增删改查时，就需要用这里的模型文件了。每个模型都对应数据库中的一张表。
- **seeders**，是存放的种子文件。一般会将一些需要添加到数据表的测试数据存在这里。只需要运行一个命令，数据表中就会自动填充进一些用来测试内容的了。

**创建模型**

```js
sequelize model:generate --name Article 
    --attributes title:string,content:text

```

**执行迁移文件(migrations)**

*可以理解为创建表格=>执行sql语句*

```js
sequelize db:migrate
```

**插入测试数据(seeders文件夹)**

```js
sequelize seed:generate --name article
```

**执行种子文件**

```js
sequelize db:seed --seed xxx-article
```

### 开发步骤

| 步骤   | 命令                                                     | 说明                               |
| :----- | :------------------------------------------------------- | :--------------------------------- |
| 第一步 | sequelize model:generate --name Article --attributes ... | 建模型和迁移文件                   |
| 第二步 | 人工处理                                                 | 根据需求调整迁移文件               |
| 第三步 | sequelize db:migrate                                     | 运行迁移，生成数据表               |
| 第四步 | sequelize seed:generate --name article                   | 新建种子文件                       |
| 第五步 | 人工处理                                                 | 将种子文件修改为自己想填充的数据   |
| 第六步 | sequelize db:seed --seed xxx-article                     | 运行种子文件，将数据填充到数据表中 |



# 开发

## 文章查询接口

1. 导入express以及路由
2. 导出路由，并到app.js进行注册
3. 导入model模型(注意大小写)
4. 进行路由撰写
5. 路由中进行sequlize的查询操作，可以用condition这些进行条件查询
6. 然后进行返回
7. 使用async，await进行异步等待数据返回

```js
const express=require('express');
const router=express.Router();

//使用模型
const {Article}=require('../../models')
router.get('/',async(req,res)=>{
try{  //查询条件
 const condition={order:[['id','DESC']]}
 // 以id为参照，然后DESC是条件
 const articles=await Article.findAll(condition);

 //返回
 res.json({
  status:true,
  message:'查询文章数据成功',
  data:{
    articles
  }
 })
}catch(err){
    //注意此处加上status
  res.status(500).json({
    status:false,
    message:'查询文章数据失败',
    errors:[err.message]
  })
 }

})


module.exports=router;
```

**通过id进行查询**

```js
const {id} = req.params =>params是获取动态参数的 此处是id
```

**如果id是主键那么sequlize中的查询方式是 fndByPk**

## 创建文章

```js
router.post('/',async(req,res)=>{
  const article=await Article.create(req.body)
  try{res.status(201).json({
    status:true,
    message:'文章创建成功',
    data:article
  })}catch(err){
    res.status(500).json({
      status:false,
      message:'文章创建失败',
      errors:[err.message]
    })
  }
})

//核心就是 xxx.create
```

## 删除文章

```js
//核心代码
1.解构req.params获取id
2.xxx.findByPk(id)
3.xxx.destroy()
   const {id}=req.params
    const article=await Article.findByPk(id)
    if(article){
      article.destroy()
```

## 更新

```js
1.获取id
2.根据id查xxx.findByPk(id)
3.根据id进行增加，并且传响应体里面的数据
    const {id}=req.params
    const article=await Article.findByPk(id)
    if(article){
      article.update(req.body)
```

## 模糊查询

1.先引入操作符号Op

```js
const {Op}=require('sequelize')
```

2.进行condition里面的添加

 

```js
condition.where =>where ....

condition.where={
xxx:
}  =>select * from 表 where xxx

condition.where={
xxx:
[Op.like]:`~${query.title}%`
}
=>select * from 表 where xxx like `%query.title%`

```

3.添加if判断

```js
const {Op}=require('sequelize')
//使用模型
const {Article}=require('../../models')
router.get('/',async(req,res)=>{
try{  //查询条件
 const query=req.query
 const condition={order:[['id','DESC']]}
 //模糊搜索
 if(query.title){
 condition.where={
  title:{
    [Op.like]: `%${query.title}%`
  }
}
```

## 

## 分页查询

```js
select * from `Atricles` LIMIT 0,10
//LIMIT 0为索引值 10为数量
//从0开始，往后查询10个
```

规律 currentPage ,offest,pageSize

前端传值是currentPage和pageSize

```js
 //当前的页数，默认是1
 const currentPage=Math.abs(Number(query.currentPage)) || 1
 //每页显示多少页数，默认是15
 const pageSize=Math.abs(Number(query.pageSize)) ||15
 const condition={
  order:[['id','DESC']],
  offset:(currentPage-1)*pageSize,
  limit:pageSize
 }
```



| 当前页数（currentPage） | 从哪里开始（offset） | 每页显示多少条（pageSize） |
| :---------------------- | :------------------- | :------------------------- |
| 第 1 页                 | 0                    | 10                         |
| 第 2 页                 | 10                   | 10                         |
| 第 3 页                 | 20                   | 10                         |

```js
SELECT * FROM `Articles` LIMIT offset, pageSize;
```

```js
// 将 findAll 方法改为 findAndCountAll 方法
// findAndCountAll 方法会返回一个对象，对象中有两个属性，一个是 count，一个是 rows，
// count 是查询到的数据的总数，rows 中才是最终查询到的数据
const { count, rows } = await Article.findAndCountAll(condition);
```

```js
实现分页，用户需要传递currentPage和pageSize两个参数
然后通过这两个参数，计算出offset
再套入到findAndCountAll中进行查询
返回了count和rows，rows里才是真正查询到的结果
```

```js
 res.json({
  status:true,
  message:'查询文章数据成功',
  data:{
    articles:rows,
    total:count,
    currentPage,
    pageSize
  }
 })
```

## 白名单/强参数过滤

```js
res.json({
data:req.body
})
//这种有req.body方式，传的是所有的值，没有任何限制
```

```js
将body里面数据指定话
req.body.title
```

## 传参校验

1.在module中配置校验内容

2.修改catch erro里面的返回错误报错格式即可

```js
1.title: {
  type: DataTypes.STRING,
  allowNull: false,
  validate: {
    notNull: {
      msg: '标题必须存在。'
    },
    notEmpty: {
      msg: '标题不能为空。'
    },
    len: {
      args: [2, 45],
      msg: '标题长度需要在2 ~ 45个字符之间。'
    }
  }
},
    //判断错误对象是不是传参问题
2.if (error.name === 'SequelizeValidationError') {
  const errors = error.errors.map(e => e.message);
//将报错编程一个数组传回到前端
  res.status(400).json({
    status: false,
    message: '请求参数错误。',
    errors
  });
} else {
  res.status(500).json({
    status: false,
    message: '创建文章失败。',
    errors: [error.message]
  });
}

```



封装处理

```js
当面对res.json成功和错误代码重复=>选择封装处理
```

```js
查询
流程 查询-> 1.查到返回值
		   2.未查到抛出错误 =>自定义类接收抛出 =>类名根据不同错误修改
class NotFoundError extends Error{
    constructor(message){
        super(message)
        this.name='NotFoundError'
    }
}

//查询文章公共方法
async function getArticle(req){
  const id=req.params
  const article=await Article.findByPk(id)
  if(!article){
    throw new NotFoundError(`ID:${id}的文章未找到`)
  }
  return article
}

//成功查询：res，message，data，code
function success(res,message,data,code=200){
  res.status(code).json({
    status:true,
    message,
    data,
  })
}
//查询失败
function failure(res, error) {
  if (error.name === 'SequelizeValidationError') {
    const errors = error.errors.map(e => e.message);
    return res.status(400).json({
      status: false,
      message: '请求参数错误',
      errors
    });
  }

  if (error.name === 'NotFoundError') {
    return res.status(404).json({
      status: false,
      message: '资源不存在',
      errors: [error.message]
    });
  }

  res.status(500).json({
    status: false,
    message: '服务器错误',
    errors: [error.message]
  });
}
```

