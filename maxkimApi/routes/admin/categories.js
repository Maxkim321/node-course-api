const express=require('express');
const router=express.Router();
const {success,failure}=require('../../utils/responses')
const {NotFoundError}=require('../../utils/errors')

const {Op}=require('sequelize')
//使用模型
const {Category,Course}=require('../../models')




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
if(query.name){
  condition.where({
  name:{
    [Op.like]:`%${query.name}%`
  }
  })
}
 const {count,rows}=await Category.findAndCountAll(condition);

 //返回
success(res,'查询文章数据成功',{
  categories:rows,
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
  const category=await getCategory(req)
  success(res,'查询文章数据成功',{category})
  }catch(err){
    failure(res,err)
  }
})

//创建文章
router.post('/',async(req,res)=>{
  const body=filterBody(req)
  const category=await Category.create(body)
  try{
    success(res,'文章创建成功',{category},201)
  }catch(err){
    failure(res,err)
  }
})

//删除文章

router.delete('/:id', async function (req, res) {
  try {
    const category = await getCategory(req);
      //防止孤儿问题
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



//更新
router.put('/:id',async(req,res)=>{
  try{
    const category=await getCategory(req)
    const body=getCategory(req)
    //更新文章
      await category.update(body)
      success(res,'分类更新成功',{category})
  }catch(err){
    failure(res,err)
  }
})

/**
 * 公共方法：查询当前分类
 */

async function getCategory(req){
  const {id}=req.params
  const category=await Category.findByPk(id)
  if(!category){
    throw new NotFoundError(`ID:${id}的分类未找到`)
  }
  return category
}
//查询分类白名单过滤
function filterBody(req){  
  return{
    name:req.body.name,
    rank:req.body.rank
  }
}

module.exports=router;







