//we will create a serializtion and deserialization mechanism using protobufjs
const protobuf = require("protobufjs");
const path = require("path");


// protobuf schema already defined in protobuf.proto file
const protoPath = path.join(__dirname, "person.proto");

// load the protobuf schema
const root = protobuf.loadSync(protoPath);

// get the message types
const Person = root.lookupType('Person');
const nameObj={
    name:"ritesh",
    age:22
}
//now lets convert a javascript object to protobuf binary format
const buffer=Person.encode(nameObj).finish();
console.log("Protobuf Binary Data:",buffer);

//now lets decode the protobuf binary data back to javascript object
const decodedObj=Person.decode(buffer);
console.log("Decoded Object:",decodedObj);






/**
 * the output will be something like this
 * Protobuf Binary Data: <Buffer 0a 06 72 69 74 65 73 68 10 16>
 * Decoded
 * Object: { name: 'ritesh', age: 22 }
 * 
 * 
 * 
 */
