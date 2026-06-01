// (c) 2026 Taraknath Karan

const express = require("express");

const {
   routeIsExistMiddleware,
   userUrlInputValidatorMiddleware,
   isUrlExistMiddleware,
   validRouteGeneratorMiddleware
} = require("./middleware.js");

const router = express.Router();


router.all("/",
   // এখানে user ঠিক url input দিয়েছে কি না চেক করে
   userUrlInputValidatorMiddleware,
   /*
   url allready exist করে নাকি চেক করে। যদি url allready exist 
   করে তাহলে আর নতুন করে route create করে DB তে রাখার দরকার নেই  
   */
   isUrlExistMiddleware,
   // এটা unique route generate করে । তাই overwrite এর ভয় নেই
   validRouteGeneratorMiddleware,
   async (req, res) => {
      const route = req.data.route;
      const url = req.query.url;
      await req.app.locals.db_collection.insertOne({ url, route });
      res.json({
         success: true,
         message: `https://${req.host}/${route}`
      })
      res.end();
   }
);

router.get("/:route", routeIsExistMiddleware, async (req, res) => {
   res.redirect(req.data.url);
   res.end();
});

module.exports = router;