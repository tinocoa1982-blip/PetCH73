// Triggering a function with a button - Using jQuery
// SELECTOR            . ACTION
$("#triggerEventBtn").click(function(){
    $("p")
});

$("#toggleP").click(function(){
    $("p").toggle();

});


$("#hideP").click(function(){
    $("p").hide();
});


$("#showP").click(function(){
    $("p").show();
});


$("#toggleP").click(function(){
    $("p")
});


$("#changePText").click(function(){
    $("p").html(" <i> Hello class! </i> ");
});


$("#applyCSS").click(function(){
    $("p")
        .css("border", "solid 1px red")
        .css("padding", "10px");
});

$("#applyCSSClass").click(function(){
    $("p").addClass("text-uppercase");
});