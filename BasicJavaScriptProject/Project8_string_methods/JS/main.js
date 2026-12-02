var to_upper = 'I will change this into uppercase'; 
document.write(to_upper.toUpperCase());
document.write('<br/>' + to_upper.search('this'));

var num_1 = 120;
document.write('<br/>' + num_1.toString());

var num_2 = 12.10111345765467733;
document.write('<br/>' + num_2.toPrecision(7));
document.write('<br/>' + num_2.toFixed(3));
document.write('<br/>' + num_1.valueOf());

function concate_function(){
	var part_1 = 'I have made';
	var part_2 = ' this into';
	var part_3 = ' whole sentence !';
	var sentence = part_1.concat(part_2,part_3);
	document.getElementById('concate_p').innerHTML = sentence;
}

function slice_function(){
	var sentence = "Hello Dear, How are you ?";
	document.getElementById('slice_p').innerHTML = sentence.slice(12,19);
}