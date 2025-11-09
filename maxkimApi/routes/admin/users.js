const express=require('express');
const router=express.Router();
const {success,failure}=require('../../utils/responses')
const {NotFoundError}=require('../../utils/errors')

const {Op}=require('sequelize')
//使用模型
const {User}=require('../../models')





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
if (query.email) {
  condition.where = {
    email: {
      [Op.eq]: query.email
    }
  };
}

if (query.username) {
  condition.where = {
    username: {
      [Op.eq]: query.username
    }
  };
}

if (query.nickname) {
  condition.where = {
    nickname: {
      [Op.like]: `%${ query.nickname }%`
    }
  };
}

if (query.role) {
  condition.where = {
    role: {
      [Op.eq]: query.role
    }
  };
}

 const {count,rows}=await User.findAndCountAll(condition);

 //返回
success(res,'查询用户数据成功',{
  users:rows,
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
  success(res,'查询用户数据成功',{article})
  }catch(err){
    failure(res,err)
  }
})

//创建用户
router.post('/',async(req,res)=>{
  const body=filterBody(req)
  const article=await User.create(body)
  try{
    success(res,'用户创建成功',{article},201)
  }catch(err){
    failure(res,err)
  }
})




//更新
router.put('/:id',async(req,res)=>{
  try{
    const article=await getArticle(req)
    const body=filterBody(req)
    //更新用户
      await article.update(body)
      success(res,'用户更新成功',{article})
  }catch(err){
    failure(res,err)
  }
})

/**
 * 公共方法：查询当前用户
 */

async function getArticle(req){
  const {id}=req.params
  const article=await User.findByPk(id)
  if(!article){
    throw new NotFoundError(`ID:${id}的用户未找到`)
  }
  return article
}
//查询用户白名单过滤
/**
 * 公共方法：白名单过滤
 * @param req
 * @returns {{password, role: (number|string|*), introduce: ({type: *}|*), sex: ({allowNull: boolean, type: *, validate: {notNull: {msg: string}, notEmpty: {msg: string}, isIn: {args: [number[]], msg: string}}}|{defaultValue: number, allowNull: boolean, type: *}|*), nickname: (string|*), company: ({type: *}|*), avatar: ({type: *, validate: {isUrl: {msg: string}}}|*), email: (string|*), username}}
 */
function filterBody(req) {
  return {
    email: req.body.email,
    username: req.body.username,
    password: req.body.password,
    nickname: req.body.nickname,
    sex: req.body.sex,
    company: req.body.company,
    introduce: req.body.introduce,
    role: req.body.role,
    avatar: req.body.avatar
  };
}


module.exports=router;







