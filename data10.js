const fs = require("fs");
const addPerson = (fname, lname,age,city,id) => {
  const allData = loadInfo();
  const doplicatedData=allData.filter((obj)=>{
    return obj.id===id
  })
  if(doplicatedData.length==0){

  allData.push({
    fname: fname,
    lname,              //lname:lname
    age,
    city,
    id
  });
  saveData(allData);
}
else{
    console.log("ERROR: the Data is doplicated !!")
}
};
// ////////////////////////////////////////////////////
//  object قرائة البيانات وتحويلها ل
const loadInfo = () => {
  try {
    const dataJson = fs.readFileSync("data20.json").toString(); //buffer => json
    return JSON.parse(dataJson); //json => object
  } catch {
    return [];
  }
};
// /////////////////////////////////////////////////////
// وتعديلها ثم تخزينه json تحويل البيانات ل
const saveData = (allData) => {
  const allDataJson = JSON.stringify(allData);
  fs.writeFileSync("data20.json", allDataJson);
};
// /////////////////////////////////////////////////////
const deletePerson=(id)=>{
    const allData=loadInfo()
    const unDeletedData=allData.filter((obj)=>{
        return obj.id!==id
    })
    saveData(unDeletedData)
}
// ///////////////////////////////////////////////////
const deleteAll=()=>{
    saveData([])
}
// ////////////////////////////////////////////////////
const readData=(id)=>{
  const allData=loadInfo()
  const needeItem=allData.find((obj)=>{
    return obj.id===id
  })
  if(needeItem){
    console.log(needeItem)
  }
  else{
    console.log("the item not found !!")
  }
}
// ////////////////////////////////////////////////////
const readAllData=()=>{
  const allData=loadInfo()
  const allItems=allData.map((obj)=>{
    return obj
  })
  console.log(allItems)
}
// ////////////////////////////////////////////////////
const listData=()=>{
  const allData=loadInfo()
  allData.forEach((obj)=>{
    console.log(obj.fname,obj.lname,obj.city)
  })
}
// ///////////////////////////////////////////////////
module.exports = {
  addPerson,
  deletePerson,
  deleteAll,
  readData,
  readAllData,
  listData
};
