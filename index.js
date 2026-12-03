
function showWether()
{
    let input=document.getElementById("input");
    getWether(input.value)
}

async function getWether(city)
{
    const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': 'f969895909msh9365929e4a71be4p14f1bcjsna402a953d229',
            'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
        }
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json();
        
        let div1=document.getElementById("main");
        let div2=document.createElement("div");
        div2.innerHTML=`
        <h3> Temperature: ${result.main.temp}
        `
        div1.appendChild(div2);

    } catch (error) {
        console.error(error);
    }
}