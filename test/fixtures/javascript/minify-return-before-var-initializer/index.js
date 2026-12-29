const mode = "active";
function hoisting() {
	switch (mode) {
		case "active":
			return later;
	}
	var later = 1;
}
console.log(hoisting());
