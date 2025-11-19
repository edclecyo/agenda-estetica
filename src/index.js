const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors()); app.use(express.json());
app.get('/', (req,res)=>res.send('ok'));
app.post('/events', async (req,res)=>{
  // salvar em Postgres
  res.json({ok:true});
});
app.listen(4000, ()=>console.log('API ok'));
