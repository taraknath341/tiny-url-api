// (c) 2026 Taraknath Karan

const userUrlInputValidator = (url) => {
   if (url == null) {
      throw {
         msg: {
            success: false,
            message: "?url not found"
         },
         status: 404
      }
   }

   if (url.indexOf("https://") === -1) {
      throw {
         msg: {
            success: false,
            message: "Use https. like https://google.com"
         },
         status: 400
      }
   }
}

module.exports = {
   userUrlInputValidator
}