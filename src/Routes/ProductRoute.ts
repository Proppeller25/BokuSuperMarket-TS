const express = require('express')
const router = express.Router() //

//import the product controller
const productController = require('../Controllers/ProductController')
const auth = require('../middleware/auth') //imports authentication middleware
const checkRole = require('../middleware/role')// imports authorization middleware
const upload = require('../middleware/upload')

//define the routes
router.post('/createproduct', auth, checkRole('superadmin', 'storekeeper'), upload.array('image', 5), productController.createProduct)

router.get('/getproducts', auth, checkRole('any'), productController.getAllProducts)

router.put('/updateproduct/:id', auth, checkRole('superadmin', 'storekeeper'), upload.array('image', 5), productController.updateProduct)

router.get('/getproducts/:id', auth, checkRole('any'), productController.getProductsById)

router.delete('/deleteproduct/:id', auth, checkRole('superadmin', 'storekeeper'), upload.array('image', 5), productController.deleteProduct)


//exprort the router to be used in other files
module.exports = router