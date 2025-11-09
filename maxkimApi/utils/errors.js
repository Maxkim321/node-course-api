// ***
// 400 错误
// ***
//* 用于表示请求参数错误，如缺失参数、参数格式错误等
//* HTTP 状态码: 400 Bad Request
//* 在 routes 中的路由处理函数中被使用
class BadRequestError extends Error{
  constructor(message){
    super(message)
    this.name='BadRequestError'
  }
}
// ***
// 401 错误
// ***
//* 用于表示未授权访问，如缺少 Token、Token 无效、用户身份验证失败等
//* HTTP 状态码: 401 Unauthorized
//* 在 admin-auth.js 中间件中被广泛使用
class UnauthorizedError extends Error{
  constructor(message){
    super(message)
    this.name='UnauthorizedError'
  }
}

// ***
// 404 错误
// ***
//* 用于表示请求的资源不存在
//* HTTP 状态码: 404 Not Found
//* 在 routes 中的路由处理函数中被使用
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
