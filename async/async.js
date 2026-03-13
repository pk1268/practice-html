// let a = 1;

// try {
//     let b = a.toUpperCase();
//     console.log(b);
    
// } catch (er) {
//     console.log("Not work", er);
    
// }


 const f =  async function () {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts')
    const data = await res.json();
    // console.log(data[0]);
    // document.write(data[0].userId)
    // document.write(data[0].title)
    // document.write(data[0].body)
  
   data.forEach(p => { document.write(` User: ${p.userId},<br> Title: ${p.title} <br>`); })
   
    
    
    
}
f()