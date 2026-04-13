let startTime;
document.getElementById("input").addEventListener("focus",function(){
    startTime=new Date().getTime();
});
function checkSpeed
(){
    let endTime=new Date ().getTime();
    let totalTime=(endTime-startTime)/1000;
    let typedText=
    document.getElementById("input").value;
    let words=typedText.split("").length;
    let speed=Math.round((words/totalTime)*60);
    document.getElementById("result").innerText="Typing Speed:"+speed+"WPM";
}