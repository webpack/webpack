function choose(value) { switch (--value) { case 1: return "hit"; } return "miss"; }
console.log(choose(2), choose(5));
export function probe(handler) {
 try { handler(choose(2)); } catch (error) { console.log("native", error.constructor.name, error.name, error.message); }
 try { throw new Error("authored message"); } catch (error) { console.log("authored", error.message); }
 try { let x = x; } catch (error) { console.log("tdz", error.name, error.message); }
}
