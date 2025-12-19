let a = ()=>{
    return new Promise((resolve, reject) =>{
        setTimeout(()=>{
            resolve(456)
        }, 4000)
    })
}

(async () => {
    let b= await a()
    console.log(b)

    let c = await a()
    console.log(c)

    let d = await a()
    console.log(d)
})()

//Output will come gradually 1)456 2)456 3)456