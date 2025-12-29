document.querySelector("button").addEventListener("click",function ok(){
    var randomNumber1=Math.floor(Math.random()*6)+1;
    var randomImage="images/"+"dice"+randomNumber1+".png";
    var image1=document.querySelector(".img1");
    image1.setAttribute("src",randomImage);
    var randomNumber2=Math.floor(Math.random()*6)+1;
    var randomImage="images/"+"dice"+randomNumber2+".png";
    var image2=document.querySelector(".img2");
    image2.setAttribute("src",randomImage);
    var i=document.querySelector("h1");
    if(randomNumber1>randomNumber2){
        i.innerHTML=" Player 1 Wins ";
    }
    else if(randomNumber1==randomNumber2){
        i.innerHTML=" OOPS! Its a Draw ";
    }
    else{
        i.innerHTML=" Player 2 Wins ";
    }
});