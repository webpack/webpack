const count = module.hot && module.hot.data ? module.hot.data.count + 1 : 1;
document.getElementById("app").textContent = "DATA_V1 " + count;
if (module.hot) {
	module.hot.dispose((data) => {
		data.count = count;
	});
	module.hot.accept();
}
