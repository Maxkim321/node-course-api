const express=require('express');
const router=express.Router();
const {success,failure}=require('../../utils/responses')
const {NotFoundError}=require('../../utils/errors')
const {Op}=require('sequelize')
//使用模型
const {Article}=require('../../models')




router.get('/',async(req,res)=>{
try{  //查询条件
 const query=req.query
 //当前的页数，默认是1
 const currentPage=Math.abs(Number(query.currentPage)) || 1
 //每页显示多少页数，默认是15
 const pageSize=Math.abs(Number(query.pageSize)) ||15
 const condition={
  order:[['id','DESC']],
  offset:(currentPage-1)*pageSize,
  limit:pageSize
 }
 //模糊搜索
if(query.title){
  condition.where({
  title:{
    [Op.like]:`%${query.title}%`
  }
  })
}
 const {count,rows}=await Article.findAndCountAll(condition);

 //返回
success(res,'查询文章数据成功',{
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
  const article=await getArticle(req)
  success(res,'查询文章数据成功',{article})
  }catch(err){
    failure(res,err)
  }
})

//创建文章
router.post('/',async(req,res)=>{
  const body=filterBody(req)
  const article=await Article.create(body)
  try{
    success(res,'文章创建成功',{article},201)
  }catch(err){
    failure(res,err)
  }
})

//删除文章
router.delete('/:id',async(req,res)=>{
  try{
   const article=await getArticle(req)
      await article.destroy()
      success(res,'文章删除成功')
  }catch(err){
    failure(res,err)
  }
})


//更新
router.put('/:id',async(req,res)=>{
  try{
    const article=await getArticle(req)
    const body=filterBody(req)
    //更新文章
      await article.update(body)
      success(res,'文章更新成功',{article})
  }catch(err){
    failure(res,err)
  }
})

/**
 * 公共方法：查询当前文章
 */

async function getArticle(req){
  const {id}=req.params
  const article=await Article.findByPk(id)
  if(!article){
    throw new NotFoundError(`ID:${id}的文章未找到`)
  }
  return article
}
//查询文章白名单过滤
function filterBody(req){
  return{
    title:req.body.title,
    content:req.body.content
  }
}

module.exports=router;










