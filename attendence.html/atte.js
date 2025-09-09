let input=document.querySelector(".input")
let item=document.querySelector(".content")
let btn=document.querySelector(".addbtn")
let absent=document.querySelector(".absenteece")
let TotalPresent=document.querySelector(".total")


let student=["farhana","aslam","safa","marwa"]
let std=[]

let itemValue=()=>{
    // insert value
    
    let attvalue=input.value
    if(!attvalue){
        alert("enter a value")
    }else if(!student.includes(attvalue)){
        alert("student not in list")
    }else if(std.includes(attvalue)){
        alert("already in list")
    }else{
        std.push(attvalue)
        let list=document.createElement("li")
        list.textContent=attvalue
        item.appendChild(list)
        
    }



    input.value=""
    input.focus()
//total students present
    TotalPresent.addEventListener("click",()=>{
        alert(`total: ${std.length}`)
    })
    //absent students
    absent.addEventListener("click",()=>{
        let absentees=student.filter(s=>!std.includes(s))   
       alert(`absentees are ${absentees}`)
    })
      
}

btn.addEventListener("click",itemValue)
input.addEventListener("keydown",(event)=>{
    console.log(event.key);
   if(event.key==="Enter"){
   
    itemValue()
   }

})