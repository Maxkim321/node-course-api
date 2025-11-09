const express =require('express')
const router=express.Router()
const {sequelize,User}=require('../../models')
const {success,failure}=require('../../utils/responses')
const {NotFoundError}=require('../../utils/errors')
const{Op}=require('sequelize')


//**
// 统计用户性别
// Get admin/charts/sex*/
router.get('/sex',async(req,res)=>{
  try{
    const male=await User.count({where:{sex:0}})
    const female=await User.count({where:{sex:1}})
    const unknown=await User.count({where:{sex:2}})
    const data=[
      {value:male,name:'男性'},
      {value:female,name:'女性'},
      {value:unknown,name:'未知'}
    ]
    success(res,'查询用户性别成功',{data})
  }catch(err){
    failure(res,err)
  }
})

//统计用户注册人数
router.get('/user',async(req,res)=>{
try{
  const [result]=await sequelize.query("SELECT DATE_FORMAT(`createdAt`, '%Y-%m') AS `month`, COUNT(*) AS `value` FROM `Users` GROUP BY `month` ORDER BY `month` ASC")
  const data={
    months:[],
    values:[]
  }
  //访问每个月的用户注册人数
  result.forEach(item=>{
    data.months.push(item.month)
    data.values.push(item.value)
  })
  success(res,'查询用户注册人数成功',{data})
}catch(err){
  failure(res,err)
}
})
module.exports=router