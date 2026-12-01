$("#resumeContainer").hide();

$(".knowMoreBtn").click(function (){
    $("#resumeContainer").slideToggle(500);
});

$("#changeModeBtn").click(function(){
    $("body").toggleClass("dark-mode");
});