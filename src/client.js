//here we will see how another ms calls grpc ms functions

const grpc = require("@grpc/grpc-js");
const protoLoader=require('@grpc/proto-loader')
const path=require('path');


//define the path to the proto file
const prot_path=path.join(__dirname , './person.proto');
//now laod the proto file
const packageDefinition=protoLoader.loadSync(prot_path);

const personProto=grpc.loadPackageDefinition(packageDefinition)


//create a grpc client
const client =new personProto.AddressBookService('localhost:50051' , grpc.credentials.createInsecure());


//call the addPerson function

function callAddPerson(){
    client.addPerson({name:'raman' , age:24} , (err, response)=>{
        if(err){
            console.error("Error calling addPerson : " , err);
        }
        else{
            console.log("addperson response : " , response)
        }
    })
}


callAddPerson(); // res: addperson response :  { name: 'raman', age: 24 }




/***
 * if you have multiple services defined in proto file you can call them similarly
 * just create a client for that service and call the methods
 * 
         const userClient = new proto.UserService(
        "localhost:50051",
        grpc.credentials.createInsecure()
        );

        const orderClient = new proto.OrderService(
        "localhost:50051",
        grpc.credentials.createInsecure()
        );

        const paymentClient = new proto.PaymentService(
        "localhost:50051",
        grpc.credentials.createInsecure()
        );
 * 
 * 
 * 
 * 
 * And if you have multiple ms then you have to create seperate file for each ms client and there are alterante ways in which you can manage multiple ms clients in a single file using dynamic imports or service registries
 * 
 * 
 * 
 */