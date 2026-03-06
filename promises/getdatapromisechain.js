function getData(dataId, getNextData){
    return new  Promise((resolve, reject) => {
        setTimeout(()=>{
            console.log("data", dataId);
            resolve("success");
            if(getNextData){
                getNextData();
            }
        },5000);
    });
}

let p1 = getData(1);
p1.then((res)=>{
    console.log(res);
    getData(2).then((res)=>{
        console.log(res);
    })
    // let p2 = getData(2);
})