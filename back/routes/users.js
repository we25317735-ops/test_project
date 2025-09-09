var express = require('express');
var router = express.Router();

/* GET 測試用路由 */
router.get('/', function(req, res, next) {
   res.json({
    message: '成功連線 user 伺服器',
    status: 'success',
    data: {
      userId: 123,
      username: 'testuser'
    }
  });

});

module.exports = router;
