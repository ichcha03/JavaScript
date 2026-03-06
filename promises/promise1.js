// let promise = new Promise((resolve,reject)=>{
//     console.log("im a promise");
//     reject("some error");
//     resolve("success");
// });
// console.log(promise);

const getPromise = ()=>{
    return new Promise((resolve,reject)=>{
        console.log("im a promise");
        resolve("success");
        // reject("some error");
    });
};


let promise = getPromise();
promise.then((res)=>{
    console.log("promise fulfilled");
    console.log(res);
})
promise.catch((err)=>{
    console.log("promise rejected");
    console.log(err);
})