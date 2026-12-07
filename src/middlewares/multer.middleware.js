import multer from "multer";


const storage = multer.diskStorage({
    destination: function(req,file,cb){
        cb(null, './public/temp')//error handling is not done here, it will be handled in the controller
    },
    filename: function(req,file,cb){
        //const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, file.originalname)
    }
})

export const upload = multer({storage: storage})
