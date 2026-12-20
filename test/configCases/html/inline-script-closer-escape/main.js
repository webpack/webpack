const x = "script";
const y = "noscript";
// a comment that ends the tag: </script>
window.__closers = {
	lessThan: 0</script/.test(x),
	shift: 1<</script/.test(x),
	noscript: 0</noscript/.test(y),
	upper: 0</SCRIPT/i.test(x),
	string: "</script></noscript>",
	template: `</script>${x}`,
	regExp: /<\/script>/.test("</script>"),
	regExpClass: /[</script]+/.exec("a</script>")[0]
};
