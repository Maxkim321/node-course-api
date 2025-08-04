const express=require('express');
const router=express.Router();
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
 condition.where={
  title:{
    [Op.like]: `%${query.title}%`
  }
}
 }
 const {count,rows}=await Article.findAndCountAll(condition);

 //返回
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
}catch(err){
  res.status(500).json({
    status:false,
    message:'查询文章数据失败',
    errors:[err.message]
  })
 }
})
//通过id查询
router.get('/:id',async(req,res)=>{
  try{const{id}=req.params
  const article=await Article.findByPk(id)
  if(article){
  res.json({
  status:true,
  message:'查询文章数据成功',
  data:{
    article
  }
 })
}else{
  res.status(404).json({
    status:false,
    message:'文章不存在',
  })
}
  }catch(err){
    res.status(500).json({
      status:false,
      message:'查询文章数据失败',
      errors:[err.message]
    })
  }
})

//创建文章
router.post('/',async(req,res)=>{
  const body=filterBody(req)
  const article=await Article.create(body)
  try{res.status(201).json({
    status:true,
    message:'文章创建成功',
    data:article
  })}catch(err){
    if (error.name === 'SequelizeValidationError') {
  const errors = error.errors.map(e => e.message);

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

  }
})

//删除文章
router.delete('/:id',async(req,res)=>{
  try{
    const {id}=req.params
    const article=await Article.findByPk(id)
    if(article){
      article.destroy()
      res.json({
        status:true,
        message:'文章删除成功',
      })
    }else{
      res.status(404).json({
        status:false,
        message:'文章不存在',
      })
    }
  }catch(err){
    res.status(500).json({
      status:false,
      message:'文章删除失败',
      errors:[err.message]
    })
  }
})


//更新
router.put('/:id',async(req,res)=>{
  try{
    const {id}=req.params
    const article=await Article.findByPk(id)
    const body=filterBody(req)
    if(article){
      article.update(body)
      res.json({
        status:true,
        message:'文章更新成功',
      })
    }else{
      res.status(404).json({
        status:false,
        message:'文章不存在',
      })
    }
  }catch(err){
    res.status(500).json({
      status:false,
      message:'文章更新失败',
      errors:[err.message]
    })
  }
})

//查询文章
function filterBody(req){
  return{
    title:req.body.title,
    content:req.body.content
  }
}
module.exports=router;