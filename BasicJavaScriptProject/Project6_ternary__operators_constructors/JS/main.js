
function check_height(){
	var height = document.getElementById('height').value;
	if(height == ''){
		document.getElementById('height_result').innerHTML = 'Please enter your height';
	} else {
		var result = height >= 52 ? 'You are tall enough' : 'You are too short';
		document.getElementById('height_result').innerHTML = result + ' to ride.';
	}
}

function vehical(make,model,year,color){
	this.vehical_make = make;
	this.vehical_model = model;
	this.vehical_year = year;
	this.vehical_color = color;
}

var john = new vehical('ford','focus','2024','white');
var Eric = new vehical('Jeep','trail hawk','2019','black');

function my_function(){
	document.getElementById('keyword_constructor').innerHTML = 'John drive a ' + john.vehical_color + ' colored ' + john.vehical_make + ' ' + john.vehical_model + ' manufactured in ' + john.vehical_year;
}

function nested_function(){
	document.getElementById('p_nested_function').innerHTML = count();
	function count(){
		var start_point = 10;
		function pluse_one(){
			return start_point += 1;
		}
		pluse_one();
		return start_point;
	}
}
