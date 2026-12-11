
const range=require('express-rate-limit')

const ratelimit=range.rateLimit({
    windowMs:5*60*1000,
    limit:5,
    message:"Please Try After 5 minutes"

})
module.exports=ratelimit;