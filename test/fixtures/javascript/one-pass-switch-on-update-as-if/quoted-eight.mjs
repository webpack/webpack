function choose(value) { switch (--value) { case 1: return "hit"; } return "miss"; }
console.log(choose(2), choose(5));
export function probe(handler) {
 try {
  handler(function (a, b, c, d, e, f, g, h) {
   switch (--a) { case 1: return "hit"; }
   return "miss";
  });
 } catch (error) { console.log("caught", error.message); }
 try { handler(class Callback { method(value) { switch (--value) { case 1: return "hit"; } return "miss"; } }); }
 catch (error) { console.log("class", error.message); }
}
