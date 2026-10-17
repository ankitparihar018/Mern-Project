const multer = require('multer');

const storage = multer.diskStorage()

const upload = multer({
    storage: storage,
    limits:{
        fileSize: 1024 * 1024 * 10 // 10 MB limit
    }
})
module.exports = upload;