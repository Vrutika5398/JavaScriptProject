document.write(typeof 5);
document.write('<br/>' + typeof 'hello');
document.write('<br/> 10' + 5);
document.write('<br/> nine' + 5);
document.write('<br/>' + 0/0);
document.write('<br/>' + isNaN('Hello friend'));
document.write('<br/>' + isNaN('01'));
document.write('<br/>' + 2E310);
document.write('<br/>' + -3E310);
document.write('<br/> is 6 > 4 = ' + (6 > 4));
document.write('<br/> is 6 < 4 = ' + (6 < 4));
document.write('<br/> is 6 == 4 = ' + (6 == 4));
document.write('<br/> is 6 == 6 = ' + (6 == 6));
document.write("<br/> is 6 === 6 = " + (6 === 6));
document.write("<br/> is 'six' === 9 = " + ('six' === 9));
document.write("<br/> is '9' === 9 = " + ('9' === 9));
document.write("<br/> is 'seven' === 'six' = " + ('seven' === 'six'));
document.write('<br/> is 5 > 10 && 5 > 1 = ' + (5 > 10 && 5 > 1));
document.write('<br/> is 5 < 10 && 5 > 1 = ' + (5 < 10 && 5 > 1));
document.write('<br/> is 5 > 10 || 5 > 1 = ' + (5 > 10 || 5 > 1));
document.write('<br/> is 5 > 10 || 5 < 1 = ' + (5 > 10 || 5 < 1));
document.write('<br/> is not 6 > 4 = ' + !(6 > 4));
document.write('<br/> is  not 6 < 4 = ' + !(6 < 4));
console.log(3 + 3);
console.log('is 6 < 4 = ' + (6 < 4));

function check_height(){
	var height = document.getElementById('height').value;
	if(height == ''){
		document.getElementById('height_result').innerHTML = 'Please enter your height';
	} else {
		var result = height >= 52 ? 'You are tall enough' : 'You are too short';
		document.getElementById('height_result').innerHTML = result + ' to ride.';
	}
}
