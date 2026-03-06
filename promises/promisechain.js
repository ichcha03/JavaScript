function async1(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("some data1");
            resolve("async1 completed");
            //reject("async1 failed");
        }, 4000);
    });
}

function async2(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("some data2");
            //resolve("async2 completed");
            resolve("async2 failed");
        }, 4000);
    });
}

// let p1 = async1();
// p1.then((res)=>{
//     console.log(res);
// })
// p1.catch((err)=>{
//     console.log(err);
// })

// let p2 = async2();
// p2.then((res)=>{
//     console.log(res);
// })
// p2.catch((err)=>{
//     console.log(err);
// })




// console.log("fetching data")


//promise chaining
console.group("fetching data1");
let p1 = async1();
p1.then((res)=>{
    console.log(res);
    console.log("fetching data2");
    let p2 = async2();
    p2.then((res)=>{
        console.log(res);
    })
    p2.catch((err)=>{
        console.log(err);
    });
});
p1.catch((err)=>{
    console.log(err);
});