import {
	catchError,
	finalize,
	firstValueFrom,
	lastValueFrom,
	map,
	mergeMap,
	of,
	scan,
	Subject,
	switchMap,
	take,
	throwError,
	toArray
} from "rxjs";

it("rxjs reduces a stream of purchases in order", async () => {
	const result = await lastValueFrom(
		of(2, 3, 4).pipe(
			map((price) => price * 2),
			scan((total, price) => total + price, 0),
			toArray()
		)
	);
	expect(result).toEqual([4, 10, 18]);
});

it("rxjs recovers from errors and runs finalizers", async () => {
	const log = [];
	const result = await firstValueFrom(
		of(2).pipe(
			mergeMap(() => throwError(() => new Error("offline"))),
			catchError((error) => {
				log.push(error.message);
				return of(7);
			}),
			finalize(() => log.push("finished"))
		)
	);
	expect(result).toBe(7);
	expect(log).toEqual(["offline", "finished"]);
});

it("rxjs unsubscribes stale inner streams", () => {
	const outer = new Subject();
	const first = new Subject();
	const second = new Subject();
	const seen = [];
	let completed = false;
	outer
		.pipe(
			switchMap((stream) => stream),
			take(2)
		)
		.subscribe({
			next: (value) => seen.push(value),
			complete: () => {
				completed = true;
			}
		});
	outer.next(first);
	first.next(1);
	outer.next(second);
	first.next(99);
	second.next(2);
	second.next(3);
	expect(seen).toEqual([1, 2]);
	expect(completed).toBe(true);
	expect(first.observed).toBe(false);
	expect(second.observed).toBe(false);
});
