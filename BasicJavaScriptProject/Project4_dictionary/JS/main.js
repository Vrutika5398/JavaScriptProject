
function btn_dictionary(){
	var animal = {species : 'dog',color : 'white',breed : 'labrador',age : 3,sound : 'bark'};
	document.getElementById('dictionary').innerHTML = 'I have ' + animal.breed + ' ' + animal.species + ' age of ' + animal.age; // display text to paragraph element
	delete animal.breed;
}
