const express=require('express')
const router=express.Router()
const {User}=require('../../models')
const {success,failure}=require('../../utils/responses')
const {Op}=require('sequelize')
const { BadRequestError } = require('../../utils/errors')
const {NotFoundError}=require('../../utils/errors')
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

router.post('/sign_in',async (req,res)=>{
  try{
    const {login,password}= req.body

    if(!login){
      throw new BadRequestError('邮箱/用户名必须填写')
    }
    if(!password){
      throw new BadRequestError('密码必须填写')
    }

    const condition={
      where:{
      [Op.or]:[
        {email:login},
        {username:login}
      ]
      }
    }

    const user=await User.findOne(condition)
    if(!user){
      throw new NotFoundError('用户不存在，无法登录')
    }
    //验证密码
    const isPasswordValid=bcrypt.compareSync(password,user.password)
    if(!isPasswordValid){
      throw new BadRequestError('密码错误')
    }
    //验证是否是管理员
    if(user.role!==100){
      throw new BadRequestError('非管理员用户，无法登录')
    }
    //生成token
    const token=jwt.sign({
      userId:user.id
    },process.env.SECRET,{
      expiresIn:'2h'
    })

    success(res,'登录成功',{token})
  }catch(error){
    failure(res,error)
  }
})

module.exports=router