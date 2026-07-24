require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const OpenAI = require("openai");

const extractText =
require("./utils/pdfExtractor");


const app = express();


app.use(cors());
app.use(express.json());



const client = new OpenAI({

    apiKey:
    process.env.OPENAI_API_KEY

});



const upload =
multer({

    dest:"uploads/"

});



app.get("/", (req,res)=>{

    res.send(
        "SmartInsights API Running"
    );

});



app.post(
"/upload",
upload.single("document"),
async(req,res)=>{


try {


    const text =
    await extractText(
        req.file.path
    );



    const response =
    await client.responses.create({

        model:"gpt-4.1-mini",


        input:`

You are a senior financial analyst.

Analyze this financial document.

Document:

${text}

`,


        text:{

            format:{

                type:"json_schema",

                name:"financial_analysis",


                schema:{

                    type:"object",

                    properties:{


                        executiveSummary:{
                            type:"string"
                        },


                        metrics:{

                            type:"object",

                            properties:{

                                revenue:{
                                    type:"string"
                                },

                                profit:{
                                    type:"string"
                                },

                                growth:{
                                    type:"string"
                                }

                            },

                            required:[
                                "revenue",
                                "profit",
                                "growth"
                            ],

                            additionalProperties:false

                        },


                        risks:{

                            type:"array",

                            items:{
                                type:"string"
                            }

                        },


                        opportunities:{

                            type:"array",

                            items:{
                                type:"string"
                            }

                        },


                        investmentInsights:{

                            type:"array",

                            items:{
                                type:"string"
                            }

                        }


                    },


                    required:[

                        "executiveSummary",
                        "metrics",
                        "risks",
                        "opportunities",
                        "investmentInsights"

                    ],


                    additionalProperties:false

                }

            }

        }

    });



    const analysis =
    JSON.parse(
        response.output[0]
        .content[0]
        .text
    );



    res.json(analysis);



}

catch(error){

    console.error(error);


    res.status(500)
    .json({

        error:error.message

    });


}


});



const PORT=5000;


app.listen(PORT,()=>{

    console.log(
        `Server running on port ${PORT}`
    );

});