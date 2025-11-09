const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
//中间件
const adminAuth = require('./middlewares/admin-auth');
const dotenv=require('dotenv')
dotenv.config()

const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');

//后台文章管理路由
const adminArticlesRouter=require('./routes/admin/articles')
//后台分类管理路由
const adminCategoriesRouter=require('./routes/admin/categories')
//后台系统设置路由
const adminSettingsRouter=require('./routes/admin/settings')
//后台用户管理路由
const adminUsersRouter=require('./routes/admin/users')
//课程
const adminCoursesRouter=require('./routes/admin/courses')
//图表
const adminEcharsRouter=require('./routes/admin/echars')
//登录路由
const adminAuthRouter=require('./routes/admin/auth')


const app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/admin/articles',adminAuth,adminArticlesRouter)
app.use('/admin/users',adminAuth,adminUsersRouter)
app.use('/admin/categories',adminAuth,adminCategoriesRouter)
app.use('/admin/settings',adminAuth,adminSettingsRouter)
app.use('/admin/courses',adminAuth,adminCoursesRouter)
app.use('/admin/echars',adminAuth,adminEcharsRouter)
app.use('/admin/auth',adminAuthRouter)
module.exports = app;
