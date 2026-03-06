const express = require('express');
const router = express.Router();

router.get('/',(req,res)=>{
    res.send("All posts");
});

router.get('/latest',(req,res)=>{
    res.send("Latest Post");
});

module.exports = router;