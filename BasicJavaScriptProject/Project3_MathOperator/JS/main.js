// onclick event for button
function btn_add(){
	var val_1 = 10;
	var val_2 = 5;
	var ans = val_1 + val_2;
	document.getElementById('math').innerHTML = val_1 + " + "  + val_2 + " = " + ans; // display text to paragraph element
}

function btn_sub(){
	var val_1 = 10;
	var val_2 = 5;
	var ans = val_1 - val_2;
	document.getElementById('math').innerHTML = val_1 + " - "  + val_2 + " = " + ans; // display text to paragraph element
}

function btn_multiplication(){
	var val_1 = 10;
	var val_2 = 5;
	var ans = val_1 * val_2;
	document.getElementById('math').innerHTML = val_1 + " * "  + val_2 + " = " + ans; // display text to paragraph element
}

function btn_devision(){
	var val_1 = 10;
	var val_2 = 5;
	var ans = val_1 / val_2;
	document.getElementById('math').innerHTML = val_1 + " / "  + val_2 + " = " + ans; // display text to paragraph element
}

function btn_mudulus(){
	var val_1 = 11;
	var val_2 = 5;
	var ans = val_1 % val_2;
	document.getElementById('math').innerHTML = val_1 + " % "  + val_2 + " = " + ans; // display text to paragraph element
}

function btn_multi_operation(){
	var val_1 = 1;
	var val_2 = 2;
	var val_3 = 10;
	var val_4 = 2;
	var val_5 = 5;
	var ans = (val_1 + val_2) * val_3 / val_4 - val_5;
	document.getElementById('math').innerHTML = "(" + val_1 + " + " + val_2 + ")" + " * " + val_3 + " / " + val_4 + " - " + val_5 + " = " + ans; // display text to paragraph element
}

function btn_unary(){
	var val_1 = 10;
	document.getElementById('math').innerHTML = -val_1 ; // display text to paragraph element
}

window.addEventListener("load", function () {
  	var val_1 = 4;
	val_1++;
  	var val_2 = 4;
	val_2--;
	document.getElementById('increment_operator').innerHTML = 'Increment of 4 is ' + val_1;
	document.getElementById('decrement_operator').innerHTML = 'Decrement of 4 is ' + val_2;
	document.getElementById('random').innerHTML = "random number between 0 to 50 is " + Math.random() * 50;
});

function btn_dictionary(){
	var animal = {species : 'dog',color : 'white',breed : 'labrador',age : 3,sound : 'bark'};
	document.getElementById('dictionary').innerHTML = 'I have ' + animal.breed + ' ' + animal.species + ' age of ' + animal.age; // display text to paragraph element
	delete animal.breed;
}
