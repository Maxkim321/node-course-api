





# 安装项目

```js
npm i -g express-generator@4
```

```js
express --no-view (不要视图，只有api),名字
```

删除public中的index.html

安装sequlize和nodemon

在配置中修改启动配置

sequlize init

 修改相关数据库配置



**模型是单数，表是复数**

# Docker and nginx

NGINX 

1.负载均衡 2.数据缓存 3.安全性 4.压缩大型视频或图片(减少带宽)



# 获取数据



| 方法       | 说明                          | 例子                                                  |
| :--------- | :---------------------------- | :---------------------------------------------------- |
| req.params | 获取路由里的参数              | /admin/articles/:id                                   |
| req.query  | 获取 URL 地址里的查询参数     | /admin/articles?title=hello&currentPage=2&pageSize=20 |
| req.body   | 获取通过 POST、PUT 发送的数据 |                                                       |

# 操作数据库常用方法

| 方法            | 说明                         |
| :-------------- | :--------------------------- |
| findAll         | 查询所有记录                 |
| findAndCountAll | 查询所有记录，并统计数据总数 |
| findByPk        | 通过主键查询单条数据         |
| create          | 创建新数据                   |
| update          | 更新数据                     |
| destroy         | 删除数据                     |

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

# 公共变量env

```
npm dotenv
```

Node.js 默认不会自动读取`.env`文件

`dotenv`是我们安装的一个 npm 包，专门用来加载`.env`文件中的配置到`process.env`对象只有执行了这行代码，`process.env.DB_USER`才能拿到`.env`文件中定义的值

**在主文件app.js中导入这段代码，用于node自动执行.env的后缀文件**

```javascript
// app.js 顶部
require('dotenv').config();  // 这行代码的作用是加载.env文件

// 其他代码...
const express = require('express');
const app = express();
// ...
```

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

**额外**

```js
    const category = await Category.findOne({ where: { name: value } })
    查找name字段等于value的，没有就没有
    然后if(category)判断有没有找到
    
    相当于findOne是去找唯一的，如果带着value去找，有，那就是true
```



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
[Op.like]:`%${query.title}%`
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



# 数据回滚

当数据库有变动且表东西不重要

**更改迁移表后进行迁移表回滚数据**

```js
sequelize db:migrate:undo
```

回滚以后，进行迁移表的修改后

**执行迁移表**

```js
sequelize db:migrate
```



# 添加新的数据

**面对不能重新重置的迁移表**

1.重新创建一个迁移表

2.修改迁移文件

```
sequelize migration:create --name add-avatar-to-user
```



```js
async up (queryInterface, Sequelize) {
  await queryInterface.addColumn('Users', 'avatar', {
    type: Sequelize.STRING
      //指定该字段的数据类型为字符串（对应数据库中的 VARCHAR 类型）
  })
},

async down (queryInterface, Sequelize) {
  await queryInterface.removeColumn('Users', 'avatar')
}

```

3.执行迁移文件

```
sequelize db:migrate
```

4.在model模型中去手动增加

# bcryptjs 加密数据

**安装包**

```
npm i bcryptjs
```

**写法1：**

```js
// 这是做了个引用
const bcrypt = require('bcryptjs');

// 生成 10 位数的盐
const salt = bcrypt.genSaltSync(10);
//盐类似于吃饭的时候，把盐撒到饭里面

// 对字符进行加密
const hash = bcrypt.hashSync('明文字符串', salt);

```

写法2：

```js
const hash = bcrypt.hashSync('明文字符串', 10);
```

**不写路由，因为写路由里面每次还要经过model的验证，所以直接写model里面**

**选用set方法，对每次提交的数据进行set方法操作**

**同理get方法，对每次获取的方法进行get处理**

```js
password: {
  type: DataTypes.STRING,
  allowNull: false,
  set(value) {
    // 检查是否为空
    if (!value) {
      throw new Error('密码必须填写。');
    }
    // 检查长度
    if (value.length < 6 || value.length > 45) {
      throw new Error('密码长度必须是6 ~ 45之间。');
    }
    // 如果通过所有验证，进行hash处理并设置值
    this.setDataValue('password', bcrypt.hashSync(value, 10));
  }
},
```

**此时将种子文件的password改成以下，重新运行，那么就是新的加密后密码**

```js
 {
      email: 'user1@clwy.cn',
      username: 'user1',
      password: bcrypt.hashSync('123123', 10),
      nickname: '普通用户1',
      sex: 0,
      role: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    },
```

# 关联模型与防止孤儿记录



**步骤**

1.创建路由，修改模型验证，注册路由=>完成正常的访问 :但是没有进行信息展开

2.model中增加

在static associate函数中添加

```
models.xxx.belongsTo(models.xxxx)
```

3.在路由中conditon进行增加 =>如果json有大小写可以进行增加as，以及attributes进行筛选

4.在父类关联的model，加入hasMany，这样父类也可以展开子类内容了

**孤儿记录：**没有父表的记录=>比如"课程"和"分类"，然后每个分类对应一个课程，然后父课程没了，只有分类了，就是孤儿记录了。



**关联模型：比如课程对应一个分类，课程也属于用户，course里面有categoryId和userId，这种关联形式的处理**

```js
//当course返回的categoryId/userId只有id时候
//当时想要扩展/展开一下id所代表的内容
//sql中的join语句
//找到course的model模型

static associate(models) {
  models.Course.belongsTo(models.Category,{as:'category'});
  models.Course.belongsTo(models.User,{as:'user'});//给返回的json改名字
}
//此时只有join后面的内容，还没有from的内容
//所以需要到路由里面进行引入
const condition = {
  attributes: { exclude: ['CategoryId', 'UserId'] },
  include: [
    {
      model: Category,
      as: 'category', //只返回叫做category的
      attributes: ['id', 'name']
    },
    {
      model: User,
      as: 'user',
      attributes: ['id', 'username', 'avatar']
    }
  ],
  order: [['id', 'DESC']],
  limit: pageSize,
  offset: offset
};
//先是通过exclude，来排除掉所有的大写的CategoryId和UserId，这样查出来的数据，就没这两个东西了。
//接着在include里也写了as，这样查出来的对应关联数据，就是小写的了。
//然后通过attributes，确定查出来的关键数据，只有部分限定的字段，而不是所有字段。

```

**此时课程对分类和用户有关联了，但是分类和用户没有对课程有关联，所以需要去他们的model里面加入hasMany进行对应**

## 解决孤儿问题

很明显，方案三最符合我们现在的需求。我们回到分类的路由代码里，增加点判断，找到删除分类这里，先做用`count`做一个查询，统计一下有没有对应的课程。只要 count > 0 ，也就是至少有一个对应的课程，那就不能让用户删掉当前分类。

```js
const { Category, Course } = require('../../models');

// ...

router.delete('/:id', async function (req, res) {
  try {
    const category = await getCategory(req);

    const count = await Course.count({ where: { categoryId: req.params.id } });
    if (count > 0) {
      throw new Error('当前分类有课程，无法删除。');
    }

    await category.destroy();
    success(res, '删除分类成功。');
  } catch (error) {
    failure(res, error);
  }
});

```

# Echarts数据统计接口

## 先count统计=>后进行数据格式构造

**观察echars需要的数据**

```js
data: [
  { value: 1048, name: 'Search Engine' },
  { value: 735, name: 'Direct' },
  { value: 580, name: 'Email' },
  { value: 484, name: 'Union Ads' },
  { value: 300, name: 'Video Ads' }
],
```

**对应着数据构造data表**

```js
   const data=[
      {value:male,name:'男性'},
      {value:female,name:'女性'},
      {value:unknown,name:'未知'}
    ]
```

**统计数据用count**

```js
  const male=await User.count({where:{sex:0}})
    const female=await User.count({where:{sex:1}})
    const unknown=await User.count({where:{sex:2}})
```

## 统计每月注册，直接执行sql语句



```js
//基础sql语句
SELECT DATE_FORMAT(`createdAt`, '%Y-%m') AS `month`, 
COUNT(*) AS `value` 
FROM `Users` 
GROUP BY `month` 
ORDER BY `month` ASC;

```

```js
//完整代码
const [results] = await sequelize.query("SELECT DATE_FORMAT(`createdAt`, '%Y-%m') AS `month`, COUNT(*) AS `value` FROM `Users` GROUP BY `month` ORDER BY `month` ASC");

const data = {
  months: [],
  values: [],
};

results.forEach(item => {
  data.months.push(item.month);
  data.values.push(item.value);
});

success(res, '查询每月用户数量成功。', { data });

//新的方法，通过forEach访问数组，然后push进数组

```



# 将response和error分开

**error**

主要是通过继承error然后进行自定义错误信息

```js
// ***
// 400 错误
// ***
class BadRequestError extends Error{
  constructor(message){
    super(message)
    this.name='BadRequestError'
  }
}
// ***
// 401 错误
// ***
class UnauthorizedError extends Error{
  constructor(message){
    super(message)
    this.name='UnauthorizedError'
  }
}

// ***
// 404 错误
// ***
class NotFoundError extends Error{
  constructor(message){
    super(message)
    this.name='NotFoundError'
  }
}
module.exports={
  BadRequestError,
  UnauthorizedError,
  NotFoundError
}

```



response

响应给前端的

```js

/**
 * 请求成功
 * @param res
 * @param message
 * @param data
 * @param code
 */

function success(res,message,data,code=200){
  res.status(code).json({
    status:true,
    message,
    data,
  })
}
/**
 * 请求失败
 * @param res
 * @param error
 */
function failure(res, error) {
  if (error.name === 'SequelizeValidationError') {
    const errors = error.errors.map(e => e.message);
    return res.status(400).json({
      status: false,
      message: '请求参数错误',
      errors
    });
  }
  if(error.name='BadRequestError'){
    return res.status(400).json({
      status: false,
      message: '请求参数错误',
      errors: [error.message]
    })
  }
  if(error.name='UnauthorizedError'){
    return res.status(401).json({
      status: false,
      message: '未授权',
      errors: [error.message]
    })
  }  if (error.name === 'NotFoundError') {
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

module.exports={
  success,
  failure
}
```



# jwt实现管理员登陆

1.登录接口开发的流程

2.验证密码的正确方式

3.使用jwt生成token

4.环境变量的使用

5.生成随机密钥

```
包需求：jwt,bcrypts,dotenv
```

**1.创建基础框架** 

**将2.email等登录条件全部放到=>login进行接收**

```js
    const {login,password}= req.body

    if(!login){
      throw new BadRequestError('邮箱/用户名必须填写')
    }
    if(!password){
      throw new BadRequestError('密码必须填写')
    }
```

**3.更改查询条件，email或者username满足其一即可**

```js
 const condition={
      where:{
      [Op.or]:[
        {email:login},
        {username:login}
      ]
      }
    }
```

**4.user表中查询**

```js
 const user=await User.findOne(condition)
    if(!user){
      throw new NotFoundError('用户不存在，无法登录')
    }
    //验证密码 
//此处是bcrypt加密验证过程
    const isPasswordValid=bcrypt.compareSync(password,user.password)
    if(!isPasswordValid){
      throw new BadRequestError('密码错误')
    }
    //验证是否是管理员
    if(user.role!==100){
      throw new BadRequestError('非管理员用户，无法登录')
    }
```

**5.生成token**

```js
  //生成token
    const token=jwt.sign({
      userId:user.id
    },process.env.SECRET
     //上方是密钥存储位置
                         ,{
      expiresIn:'2h'
    })
```

**jwt需要到注册，entv变量需要到app.js注册**

```js
const jwt = require('jsonwebtoken');
```

# 通过中间件验证token

**中间件文件名:middlewares**

前端传递token一般放 **请求头中headers**

```js
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { UnauthorizedError } = require('../utils/errors');
const { success, failure } = require('../utils/responses');

module.exports = async (req, res, next) => {
  try {
    // ...
  } catch (error) {
    failure(res, error);
  }
};
```

## 验证token

```js
//官方文档
var decoded = jwt.verify(token, 'shhhhh');
console.log(decoded.foo) // bar
//第一行是用来验证token是否正确的，后面的第二个参数，是当时用来生成token的秘钥。
//第二行，则是可以将当时生成token的数据解析数据出来。
```

```js
const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { UnauthorizedError } = require('../utils/errors');
const { success, failure } = require('../utils/responses');

module.exports = async (req, res, next) => {
  try {
    const {token}=req.headers
    if(!token){
      throw new UnauthorizedError('当前接口需要认证才能访问')
    }
    //验证token
    const decoded=jwt.verify(token,process.env.SECRET)
    const {userId}=decoded
    // 查询一下，当前用户
       const user = await User.findByPk(userId);
      if (!user) {
       throw new UnauthorizedError('用户不存在。')
        }

       // 验证当前用户是否是管理员
       if (user.role !== 100) {
         throw new UnauthorizedError('您没有权限使用当前接口。')
       }
    // 如果通过验证，将 user 对象挂载到 req 上，方便后续中间件或路由使用
        req.user = user;
        // 一定要加 next()，才能继续进入到后续中间件或路由
          next()
    } catch (error) {
      failure(res, error);
    }
};

```

## 新增的token报错response

```js
function failure(res, error) {
  // ...

  if (error.name === 'JsonWebTokenError') {
    return res.status(401).json({
      status: false,
      message: '认证失败',
      errors: ['您提交的 token 错误。']
    });
  }

  if (error.name === 'TokenExpiredError') {
    return res.status(401).json({
      status: false,
      message: '认证失败',
      errors: ['您的 token 已过期。']
    });
  }

  // ...
}
```

## 中间件挂载

```js
const adminAuth = require('./middlewares/admin-auth');
```

```js
//添加到路由中间即可 
app.use('/admin/articles', adminAuth, adminArticlesRouter);
```

