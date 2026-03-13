async function getData() {
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve(555)
        },5000);
    });
    
};
async function getData() {
    let x=await fetch('https://jsonplaceholder.typicode.com/posts');
    let data=await x.json();
    return data;
    
};
async function main() {
    console.log("my data 1");
     console.log("my data 2");
      console.log("my data 3");


      let dta= await getData();
      console.log(dta);
      console.log("my data 4");
     console.log("my data 5");
      console.log("my data 6");
    
};