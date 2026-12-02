var x = 10;

function add_num_1(){
	document.write(x + 1);
	console.log(x + 1);
}

function add_num_2(){
	document.write('<br/>' + (x + 10));
	console.log(x + 10);
}

add_num_1();
add_num_2();

function add_local_num_1(){
	var y = 20;
	document.write('<br/>' + (y + 1));
	console.log(y + 1);
}

function add_local_num_2(){
	document.write('<br/>' + (y + 10));
	console.log(y + 10);
}

add_local_num_1();
add_local_num_2();

function check_if(){
	if(new Date().getHours() < 18){
		document.getElementById('greeting').innerHTML = 'How are you today ?';
	}
}

function check_age(){
	var age = document.getElementById('age').value;
	if(age == ''){
		document.getElementById('age_result').innerHTML = 'Please enter your age';
	} else {
		if(age >= 18){
			document.getElementById('age_result').innerHTML = 'You are old enogh to vote';
		} else {
			document.getElementById('age_result').innerHTML = 'You are not old enogh to vote';
		}
	}
}

function check_time(){
	var time = new Date().getHours();
	var result;
	if(time < 12 && time > 0){
		result = "It's a morning time.";
	} else if(time >= 12 && time < 18){
		result = "It's a afternoon time.";
	} else {
		result = "It's a evening time.";
	}
	
	document.getElementById('time_result').innerHTML = result;
}
