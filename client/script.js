const button =
document.getElementById("uploadBtn");


const dropZone =
document.getElementById("dropZone");


const fileInput =
document.getElementById("fileInput");


let selectedFile = null;

let financialChart;



fileInput.addEventListener(
"change",
(event)=>{

    selectedFile =
    event.target.files[0];

});



dropZone.addEventListener(
"dragover",
(event)=>{

    event.preventDefault();

    dropZone.classList.add(
        "dragover"
    );

});



dropZone.addEventListener(
"dragleave",
()=>{

    dropZone.classList.remove(
        "dragover"
    );

});



dropZone.addEventListener(
"drop",
(event)=>{

    event.preventDefault();


    dropZone.classList.remove(
        "dragover"
    );


    selectedFile =
    event.dataTransfer.files[0];


    fileInput.files =
    event.dataTransfer.files;

});



button.addEventListener(
"click",
async ()=>{


    const file =
    selectedFile ||
    fileInput.files[0];


    if(!file){

        alert("Please upload a PDF");

        return;

    }



    const formData =
    new FormData();


    formData.append(
        "document",
        file
    );



    document
    .getElementById("status")
    .innerText =
    "Analyzing document...";



    try {


        const response =
        await fetch(
            "http://localhost:5000/upload",
            {
                method:"POST",
                body:formData
            }
        );



        const data =
        await response.json();



        document
        .getElementById("dashboard")
        .classList
        .remove("hidden");



        document
        .getElementById("summary")
        .innerText =
        data.executiveSummary;



        document
        .getElementById("revenue")
        .innerText =
        data.metrics.revenue;



        document
        .getElementById("profit")
        .innerText =
        data.metrics.profit;



        document
        .getElementById("growth")
        .innerText =
        data.metrics.growth;



        document
        .getElementById("risks")
        .innerHTML =
        data.risks
        .map(
            item=>`<li>${item}</li>`
        )
        .join("");



        document
        .getElementById("opportunities")
        .innerHTML =
        data.opportunities
        .map(
            item=>`<li>${item}</li>`
        )
        .join("");



        document
        .getElementById("insights")
        .innerHTML =
        data.investmentInsights
        .map(
            item=>`<li>${item}</li>`
        )
        .join("");



        const revenueValue =
        parseFloat(
            data.metrics.revenue
            .replace(/[^0-9.]/g,"")
        );


        const profitValue =
        parseFloat(
            data.metrics.profit
            .replace(/[^0-9.]/g,"")
        );



        if(financialChart){

            financialChart.destroy();

        }



        const ctx =
        document
        .getElementById("financialChart")
        .getContext("2d");



        financialChart =
        new Chart(ctx, {

            type:"bar",

            data:{

                labels:[
                    "Revenue",
                    "Profit"
                ],

                datasets:[{

                    label:
                    "Financial Metrics",

                    data:[
                        revenueValue,
                        profitValue
                    ],

                    backgroundColor:[
                        "#163a5c",
                        "#2e8b57"
                    ]

                }]

            },

            options:{

                responsive:true,

                plugins:{

                    legend:{
                        display:false
                    }

                }

            }

        });



        document
        .getElementById("status")
        .innerText =
        "Complete";


    }

    catch(error){

        document
        .getElementById("status")
        .innerText =
        "Error: " + error.message;

    }


});