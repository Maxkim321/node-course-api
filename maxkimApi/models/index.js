// 1. 导入必要的模块
'use strict';
const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const process = require('process');
const basename = path.basename(__filename); // 当前文件名(index.js)
const env = process.env.NODE_ENV || 'development'; // 环境变量，默认为development
const config = require(__dirname + '/../config/config.json')[env]; // 加载对应环境的配置
const db = {}; // 用于存储所有模型

// 2. 创建Sequelize实例(数据库连接)
let sequelize;
if (config.use_env_variable) {
  // 如果配置中使用环境变量
  sequelize = new Sequelize(process.env[config.use_env_variable], config);
} else {
  // 否则使用配置中的用户名、密码等
  sequelize = new Sequelize(config.database, config.username, config.password, config);
}

// 3. 自动加载所有模型文件
fs
  .readdirSync(__dirname) // 读取models目录下的所有文件
  .filter(file => {
    // 过滤条件：不是隐藏文件、不是当前文件(index.js)、是.js文件、不是测试文件
    return (
      file.indexOf('.') !== 0 &&
      file !== basename &&
      file.slice(-3) === '.js' &&
      file.indexOf('.test.js') === -1
    );
  })
  .forEach(file => {
    // 加载每个模型文件，并传入sequelize实例和数据类型
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model; // 将模型存储到db对象中
  });

// 4. 处理模型间的关联关系
Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    // 如果模型定义了associate方法，调用它来建立关联
    db[modelName].associate(db);
  }
});

// 5. 导出数据库对象
 db.sequelize = sequelize; // 数据库连接实例
 db.Sequelize = Sequelize; // Sequelize类

module.exports = db;
