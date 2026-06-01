// (c) 2026 Taraknath Karan

const { userUrlInputValidator } = require("./validate.js");
const { RandomRouteGenarator } = require("./service.js");

const error_handle_middleware = (err, req, res, next) => {
   if (err?.status) {
      res.status(err.status).json(err.msg);
      return;
   }

   console.log(err);
   res.status(500).end("Server Error");
}


// এখানে user ঠিক url input দিয়েছে কি না চেক করে
const userUrlInputValidatorMiddleware = async (req, res, next) => {
   const url = req.query.url;
   userUrlInputValidator(url);
   next();
}


/*
   url allready exist করে নাকি চেক করে। যদি url allready exist 
   করে তাহলে আর নতুন করে route create করে DB তে রাখার দরকার নেই  
*/
const isUrlExistMiddleware = async (req, res, next) => {
   const url = req.query.url;
   let data = await req.app.locals.db_collection.findOne({ url }, {
      projection: ["route"]
   })
   if (data != null) {
      res.json({
         success: true,
         message: `https://${req.host}/${data.route}`
      });
      res.end();
      return;
   }
   req.data = data;
   next();
}


// এটা unique route generate করে । তাই overwrite এর ভয় নেই
const validRouteGeneratorMiddleware = async (req, res, next) => {
   let route;
   async function routeIsValid() {
      route = RandomRouteGenarator();
      req.data = await req.app.locals.db_collection.findOne({ route }, {
         projection: ["route"]
      });
      if (req.data != null) {
         return await routeIsValid();
      }
   }
   await routeIsValid();
   req.data = { route }
   next();
}

/*
যখন visitor এমন tiny url route এ request করে যা আগে create করা হয়নি। 
এই middleware সেটা যাচাই করে 
*/
const routeIsExistMiddleware = async (req, res, next) => {
   const route = req.params.route;
   const data = await req.app.locals.db_collection.findOne({ route }, {
      projection: ["url"]
   });
   if (data == null) {
      res.status(404).json({
         message: "Page Not Found",
         status: 404,
         success: false
      });
      return;
   }
   req.data = data;
   next();
}

module.exports = {
   error_handle_middleware,
   userUrlInputValidatorMiddleware,
   isUrlExistMiddleware,
   validRouteGeneratorMiddleware,
   routeIsExistMiddleware
};