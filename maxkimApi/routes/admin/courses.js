const express=require('express');
const router=express.Router();
const {success,failure}=require('../../utils/responses')
const {NotFoundError}=require('../../utils/errors')
const {Op}=require('sequelize')
//使用模型
const {Course}=require('../../models')
//引入分类模型
const { Category } = require('../../models');
//引入用户模型
const { User } = require('../../models');




router.get('/',async(req,res)=>{
try{  //查询条件
 const query=req.query
 //当前的页数，默认是1
 const currentPage=Math.abs(Number(query.currentPage)) || 1
 //每页显示多少页数，默认是15
 const pageSize=Math.abs(Number(query.pageSize)) ||15
 const condition={
   attributes: { exclude: ['CategoryId', 'UserId'] },
  include: [
    {
      model: Category,
      as: 'category',
      attributes: ['id', 'name']
    },
    {
      model: User,
      as: 'user',
      attributes: ['id', 'username', 'avatar']
    }
  ],
  order:[['id','DESC']],
  offset:(currentPage-1)*pageSize,
  limit:pageSize
 }
 //模糊搜索
if (query.categoryId) {
  condition.where = {
    categoryId: {
      [Op.eq]: query.categoryId
    }
  };
}

if (query.userId) {
  condition.where = {
    userId: {
      [Op.eq]: query.userId
    }
  };
}

if (query.name) {
  condition.where = {
    name: {
      [Op.like]: `%${ query.name }%`
    }
  };
}

if (query.recommended) {
  condition.where = {
    recommended: {
      // 需要转布尔值
      [Op.eq]: query.recommended === 'true'
    }
  };
}

if (query.introductory) {
  condition.where = {
    introductory: {
      [Op.eq]: query.introductory === 'true'
    }
  };
}

 const {count,rows}=await Course.findAndCountAll(condition);

 //返回
success(res,'查询课程数据成功',{
  articles:rows,
  pagination:{
    total:count,
    currentPage,
    pageSize
}
})
}catch(err){
  failure(res,err)
 }
})

//通过id查询
router.get('/:id',async(req,res)=>{
  try{
  const course=await getArticle(req)
  success(res,'查询课程数据成功',{course})
  }catch(err){
    failure(res,err)
  }
})

//创建课程
router.post('/',async(req,res)=>{
  const body=filterBody(req)
  const course=await Course.create(body)
  try{
    success(res,'课程创建成功',{course},201)
  }catch(err){
    failure(res,err)
  }
})

//删除课程
router.delete('/:id',async(req,res)=>{
  try{
   const course=await getArticle(req)
      await course.destroy()
      success(res,'课程删除成功')
  }catch(err){
    failure(res,err)
  }
})


//更新
router.put('/:id',async(req,res)=>{
  try{
    const course=await getArticle(req)
    const body=filterBody(req)
    //更新课程
      await course.update(body)
      success(res,'课程更新成功',{course})
  }catch(err){
    failure(res,err)
  }
})

/**
 * 公共方法：查询当前课程
 */

async function getArticle(req){
  const {id}=req.params
  const course=await Course.findByPk(id)
  if(!course){
    throw new NotFoundError(`ID:${id}的课程未找到`)
  }
  return course
}
//查询课程白名单过滤
function filterBody(req){
  return{
  categoryId: req.body.categoryId,
    userId: req.body.userId,
    name: req.body.name,
    image: req.body.image,
    recommended: req.body.recommended,
    introductory: req.body.introductory,
    content: req.body.content
  }
}

module.exports=router;







