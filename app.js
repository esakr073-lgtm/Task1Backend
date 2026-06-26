// const fs=require("fs")
// fs.writeFileSync("data1.txt","Eslam Ali")
// console.log(fs.readFileSync("data1.txt").toString())
// fs.appendFileSync("data1.txt"," Sakr")
// console.log(fs.readFileSync("data1.txt").toString())

// ////////////////////////////////////////////////////////////

// const x = require("./data.js");
// console.log(x.fname + " " + x.lname);
// console.log(x.lname);

// ///////////////////////////////////////////////////////////

// const validator=require("validator")
// console.log(validator.isEmail("eslam@gmail.com"))

// //////////////////////////////////////////////////////////

// console.log(process.argv)
// console.log(process.argv[2])

// //////////////////////////////////////////////////////////

const yargs = require("yargs");
const data10 = require("./data10.js");
yargs.command({
  command: "add",
  describe: "add an item",
  builder: {
    fname: {
      describe: "the first name",
      demandOption: true,
      type: "string",
    },
    lname: {
      describe: "the last name",
      demandOption: true,
      type: "string",
    },
  },
  handler: (x) => {
    data10.addPerson(x.fname, x.lname,x.age,x.city,x.id);
  },
});
// //////////////////////////////////////////////////////////
yargs.command({
  command: "delete",
  describe: "delete an item",
  handler: (x) => {
    data10.deletePerson(x.id)
  },
});
// /////////////////////////////////////////////////////////
yargs.command({
  command: "deleteAll",
  describe: "delete All item",
  handler: () => {
    data10.deleteAll()
  },
});
// //////////////////////////////////////////////////////////
yargs.command({
  command: "read",
  describe: "read an item information",
  builder:{
    
  },
  handler: (x) => {
    data10.readData(x.id)
  },
});
// //////////////////////////////////////////////////////////
yargs.command({
  command: "readAll",
  describe: "read All items information",
  handler: (x) => {
    data10.readAllData(x.id)
  },
});
// //////////////////////////////////////////////////////////
yargs.command({
  command: "list",
  describe: "list data",
  handler: () => {
    data10.listData()
  },
});

yargs.argv
