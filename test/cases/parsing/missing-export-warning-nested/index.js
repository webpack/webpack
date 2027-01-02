import * as m from "./a";
import { ns } from "./f";

if (Math.random() < 0) {
	m.A;
	m.x.B;
	m.x.y.C;
	m.x.y.z.D;
	m.x.y.Z.D;
	m.x.y.z.v.E;
	m.x.y.Z.v.E;
	m.p.r.q;
	ns.B;
}

it("should emit the correct warnings", () => {});
