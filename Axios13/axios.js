// Axios Explanation

// let btn = document.querySelector("button");
// // btn.addEventListener("click", async() => {
// //     let fact = await getfacts();
// //     console.log(fact);
// //     let p = document.querySelector("#result");
// //     p.innerText = fact;
     
// // })


// // let url = "https://catfact.ninja/fact";


// // async function getfacts(){
// //     try{
// //         let res = await axios.get(url);
// //        return res.data.fact;
// //     }catch(e){
// //         console.log("error -", e);
// //         return "No fact found";
// //     }
// // }


//How to retrive Dog piuc Api

let btn1 = document.querySelector("button");
let url2 = "https://dog.ceo/api/breeds/image/random";


btn.addEventListener("click", async() => {
});
async function getImage(){
    try{
        let res = await axios.get(url2);
        console.log(res.data.message);
    }catch(e){
        console.log("error -", e);
        return "No image found";
    }
}

