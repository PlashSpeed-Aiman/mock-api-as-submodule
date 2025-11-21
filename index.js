async function GetDataFromApi(){
    const result = fetch("https://localhost:4000")

    // return mock data 
    return {
        "data":{
            "name" : "Aiman",
            "matric_number" : "1729963"
        }
    }
}

export default GetDataFromApi;