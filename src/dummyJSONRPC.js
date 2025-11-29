const  express = require('express')
const app = express()
const port = 3000

app.use(express.json());

function sum(num1, num2){
    return num1+num2;
}

 // this is not the exact way to implement JSON-RPC but a dummy implementation for testing purpose , you can improve it as per your need
app.post('/rpc' , (req, res)=>{
    const {method , params , id }= req.body;
    if(!method || !params || !id || method!=='2.0'){
        res.status(400).json({
            jsonrpc: "2.0",
            error: {
                code: -32600,
                message: "Invalid Request"
            },
            id: id || null
        });
        return;
    }
    let result;
    if(method==='sum'){
        result=sum(params[0], params[1]);
        res.json({
            jsonrpc: "2.0",
            result: result,
            id: id
        });
    }
})






app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(` app listening on port ${port}!`))