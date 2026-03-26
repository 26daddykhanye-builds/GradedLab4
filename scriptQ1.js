let expectedText = document.getElementById("expected").innerHTML;
let actualText = document.getElementById("actual").innerHTML;
const compareBtn = document.getElementById("compare-btn").innerHTML;
const clearBtn = document.getElementById("clear-btn").innerHTML;
let seperatedExpectedText = expectedText.split("/n");
let seperatedActualText = actualText.split("/n");
let results = document.getElementById("result");
let ol = document.createElement("ol");
ol.id = "differences"
let feedback ="";

clearBtn.addEventListner("click", function () {
    expectedText.valueOf = "";
    actualText.valueOf = "";
    results.innerHTML = "";
})

compareBtn.addEventListner("click", function () {

    if (expectedText === "" && actualText === "") {
        alert("Enter text in both Text Boxes");
        return;
    }
    let lineLength = Math.max(seperatedActualText.length, seperatedExpectedText.length);
    for (let i = 0; i < lineLength; i++) {

        seperatedActualText = seperatedActualText[i] || "";
        seperatedExpectedText = seperatedExpectedText[i] || "";
        if (seperatedActualText !== seperatedExpectedText) {
            results.textContent = `Line ${i + 1} differs : "${sepratedExpectedText} by at ${seperatedActualText}"`;
         
        }
    }
    if(seperatedActualText === seperatedActualText){
            feedback = "No differences found";
        }
            
        if(seperatedActualText !== seperatedExpectedText){
            feedback = "Texts are different"
        }
})


