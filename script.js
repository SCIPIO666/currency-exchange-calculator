
 const API_KEY = "xxxxxxxxxxxxx";//use api key(i used )https://app.exchangerate-api.com
const url = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`;

fetch(url)
.then(response => {
  
    if (!response.ok) {
         throw new Error(`API failed with status: ${response.status}`);    
    }
       return response.json(); 
})
.then(result => {
    const data=result.conversion_rates;
    const fromCurrency=document.querySelector("#from-currency");
    for(let key in data){
        if(data.hasOwnProperty(key)){
            const option=document.createElement("option");
            option.value=key;
            option.textContent=key;
            fromCurrency.appendChild(option);
        }
}

 const toCurrency=document.querySelector("#to-currency");
    for(let key in data){
        if(data.hasOwnProperty(key)){
            const option=document.createElement("option");
            option.value=key;
            option.textContent=key;
            toCurrency.appendChild(option);
        }
    }
console.info("currency codes loaded") ;
})
.catch(err => {

    console.error("Fetch Error:", err.message);
});


function calculateConversionOnClick(){
    const fromCurrencyCode  = document.getElementById("from-currency").value;
    const toCurrencyCode = document.getElementById("to-currency").value;
    const amountToConvert= document.getElementById("from-amount").value;
    const result=document.getElementById("to-amount");
    //alert(`${fromCurrencyCode},${toCurrencyCode}`);

    const notification=document.querySelector(".result-display");
    const notificationRatesText=document.querySelector("#rates-alert");

       let newAlert=document.createElement("p");
       newAlert.classList.add("alert")
    
    if(fromCurrencyCode===toCurrencyCode){
        removeAlerts()
        notificationRatesText.style.display="none";
        newAlert.classList.add("notify");
        notification.appendChild(newAlert);
        newAlert.textContent="Select A Different Currency to convert to";
    }else{
        removeAlerts();
        notificationRatesText.style.display="block";           
        alert("calculating now");
        calculateExchangeRate(fromCurrencyCode,toCurrencyCode,amountToConvert,result);
        alert("done");

    }
 
}

function calculateExchangeRate(fromCode,toCode,amount,display){
        const fromCurrency= fromCode;
        const toCurrency=toCode;
        const amountToConvert=amount;
        const output=display;
        const result=document.getElementById("to-amount");
        const fromCurrencyDisplay= document.getElementById("display-from-currency");
        const toCurrencyDisplay=document.getElementById("display-to-currency");
        const exchangeRateDisplay=document.getElementById("exchange-rate");

        const url2 = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${fromCurrency}`;
    fetch(url2)
    .then(response => {
    
            if (!response.ok) {
                throw new Error(`API failed with status: ${response.status} at calculation stage`);    
            }
            return response.json(); 
        })
        .then(result => {
            const AllCurrencies=result.conversion_rates;
            const rate = AllCurrencies[toCurrency]; 
        
        if (rate !== undefined) {
            const convertedResult = amountToConvert * rate;
            output.value = convertedResult.toFixed(2); // Show 2 decimal places
            fromCurrencyDisplay.classList.add("display-from-currency");
            toCurrencyDisplay.classList.add("display-to-currency");
            exchangeRateDisplay.classList.add("exchange-rate")
            fromCurrencyDisplay.textContent = fromCode;
            toCurrencyDisplay.textContent = toCode;
            exchangeRateDisplay.textContent = rate.toFixed(6); // Show 6 decimal places for rate
            console.info(toCurrentRate);
            console.info(convertedResult);
        } else {
            console.error(`Rate for ${toCurrency} not found.`);
            result.value = "Error";
        }

    })
    .catch(err=>{
        const printError=`failed to calculte,${err.message}`;
        console.error(printError);
        return printError;
    })
}

function removeAlerts(){
        if(document.querySelector(".alert")){
           const allAlerts=document.querySelectorAll(".alert")
           allAlerts.forEach(alert => {
                alert.remove();
           });
        }
}

const convertButton=document.querySelector(".calculate-btn");
 convertButton.addEventListener("click",calculateConversionOnClick);


