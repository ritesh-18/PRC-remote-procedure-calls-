// here we are creating a backend using grpc

const path = require("path");
const grpc = require("@grpc/grpc-js");
const protoLoader = require("@grpc/proto-loader");

// define the path to the proto file
const PROTO_PATH = path.join(__dirname, "./person.proto");


//load the proto file
const packageDefinition=protoLoader.loadSync(PROTO_PATH)

const personProto=grpc.loadPackageDefinition(packageDefinition)

const PERSONS=[
    {name:"Ritesh", age:22},
]

//implement the addPerson function
// here person is like call object which contains the request from client
// and callback is used to send response back to client
function addPerson(call , callback){
    console.log("Received person:", call);
    let data={
        name : call.request.name,
        age : call.request.age,
        
    }
    PERSONS.push(data);
    callback(null , data);
}

function getPersonByName(call , callback){
    console.log("Get Persons called" , call.request.name);

    const person=PERSONS.find(p=>p.name===call.request.name);
    console.log("Found person:", person);

   let err={
            code: grpc.status.NOT_FOUND,
            details: "Person not found"
        }

   if(!person){
    callback(err , null);
    return;
   }
    callback(null , person);
}
//create and start the grpc server
const server=new grpc.Server();
server.addService(personProto.AddressBookService.service , {addPerson : addPerson , getPersonByName: getPersonByName});

server.bindAsync('0.0.0.0:50051' , grpc.ServerCredentials.createInsecure() , ()=>{
    // server.start();
    console.log("gRPC server running at http://localhost:50051");
})




/***
 * If you are using ts to write grpc server then you need to install @grpc/grpc-js and @grpc/proto-loader types
 * and you need to run script file for creating a types presnt in node_modules/@grpc/proto-loader 
 * go to the offiicial npm page and see how to add types and also how to create a handler for grpc server in typescript
 * 
 * 
 * 
 */