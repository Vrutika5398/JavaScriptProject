let x = 10;
document.write(x);
{
	let x = 20;
	document.write("<br/>" + x);
}
document.write("<br/>" + x);

// onclick event for button
function btn_while(){
	var x = 5;
	var result = '';
	while(x >= 1){
		result += "<br/>" + x;
		x--;
	}
	document.getElementById('while_result').innerHTML = result; // display text to paragraph element
}

function btn_for(){
	var instrument = ['drum','piano','bass','violin','flute'];
	var result = '';
	for(x = 0; x < instrument.length; x++){
		result += "<br/>" + instrument[x];
	}
	document.getElementById('for_result').innerHTML = result; // display text to paragraph element
}

function btn_array(){
	var cat = [];
	var result = '';
	cat[0] = "playing";
	cat[1] = "eating";
	cat[2] = "sleeping";
	cat[3] = "running";
	document.getElementById('array_result').innerHTML = "My cat is " + cat[2]; // display text to paragraph element
}

function btn_constant(){
	const instrument = {type:"piano",color:"black",cost:"500"};
	instrument.color = 'blue';
	instrument.cost = "1000";
	document.getElementById('constant_result').innerHTML = "The cost of " + instrument.color + " " + instrument.type + " is " + instrument.cost; // display text to paragraph element
	const x = 10;
	x = 2;
	console.log(x); // display text to paragraph element
}

function btn_object(){
	let instrument = {type:"piano",color:"black",cost:"500",description : function(){
		return "The cost of " + this.color + " " + this.type + " is " + this.cost;
	}};
	document.getElementById('object_result').innerHTML = instrument.description(); // display text to paragraph element
}

