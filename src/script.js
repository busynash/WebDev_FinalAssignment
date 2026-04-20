window.onload = function (){
    loadQuestion();

    let newBtn = document.getElementById("newBtn");

    newBtn.onclick = function(){
        loadQuestion();
    }
}

var correct = "";

function loadQuestion()
{
    let qDiv = document.getElementById("question");
    let ansDiv = document.getElementById("answers");
    let resultDiv = document.getElementById("feedback");

    resultDiv.innerHTML = "";

    fetch("https://opentdb.com/api.php?amount=1&category=15&type=multiple")
    .then(function(res){
        return res.json();
    })
    .then(function(data){

        if(data.response_code != 0)
        {
            loadQuestion();
        }
        
        let q = data.results[0].question;

        let a1 = data.results[0].incorrect_answers[0];
        let a2 = data.results[0].incorrect_answers[1];
        let a3 = data.results[0].incorrect_answers[2];
        let a4 = data.results[0].correct_answer;

        correct = a4;

        qDiv.innerHTML = q;
        ansDiv.innerHTML = "";

        let all = [a1, a2, a3, a4];

        mix(all);

        for(let i = 0; i < all.length; i++)
        {
            let b = document.createElement("button");
            b.innerHTML = all[i];

            b.onclick = function(){
            check(all[i]);
            stopButtons();
            };

            ansDiv.appendChild(b);
        }

    });
}

function check(choice)
{
    let resultDiv = document.getElementById("feedback");
    let ansDiv = document.getElementById("answers");
    let buttons = ansDiv.getElementsByTagName("button");

    for(let i = 0; i < buttons.length; i++)
    {
        if(buttons[i].innerHTML === correct)
        {
            buttons[i].style.backgroundColor = "green";
        }

        if(buttons[i].innerHTML === choice && choice != correct)
        {
            buttons[i].style.backgroundColor = "red";
        }
    }

    if(choice === correct)
    {
        resultDiv.innerHTML = "Correct!";
    }
    else
    {
        resultDiv.innerHTML = "Wrong!";
    }
}

function stopButtons()
{
    let ansDiv = document.getElementById("answers");
    let buttons = ansDiv.getElementsByTagName("button");

    for(let i = 0; i < buttons.length; i++)
    {
        buttons[i].disabled = true;
    }
}

function mix(arr)
{
    for(let i = 0; i < arr.length; i++)
    {
        let rand = Math.floor(Math.random() * arr.length);

        let temp = arr[i];
        arr[i] = arr[rand];
        arr[rand] = temp;
    }

    return arr;
}