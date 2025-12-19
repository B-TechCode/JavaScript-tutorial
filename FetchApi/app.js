//fETCH-- The fetch Api provides an interface for fetching (sending/receiving) resources

const URL = "https://catfact.ninja/facts";


const getFacts = async () => {
    console.log("getting data ....");
    let response = await fetch(URL);
    console.log(response);    //JSON Format

    let data = await response.json();  //usable data
    console.log(data);
     

}