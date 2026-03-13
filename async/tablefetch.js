let employee=[
    {
        "name":"A",
        "Add":"Pantna",
        "Email":"A.kumar@gmail.com",
        "Age":23,
        "add":45
    },
    {
         "name":"B",
        "Add":"Ranchi",
        "Email":"P.kumar@gmail.com",
        "Age":20
        
    
    },
    {
         "name":"C",
        "Add":"Dhanbad",
        "Email":"c.kumari@gmail.com",
        "Age":23
        
    },
    {
         "name":"D",
        "Add":"Tatanagar",
        "Email":"D.kumari@gmail.com",
        "Age":28
    
    },
];
function creatTable(){
  
   let header =Object.keys(employee[0]);
  
   let headrow='<tr>';
   for(let i=0;i<header.length;i++){
    headrow+='<th>'+header[i]+'</th>';
   }

   headrow+='</tr>';
   let allRcrds='';
   for(let i=0;i<employee.length;i++){

    allRcrds+='<tr>';
    for(let j=0;j<header.length;j++){
    let head=header[j];
   allRcrds+='<td>'+employee[i][head]+'</td>';
    };

    allRcrds+='</tr>';
   };
   let table=document.getElementById('displayData');
   table.innerHTML=headrow+allRcrds;

}
window.onload=creatTable();
   
