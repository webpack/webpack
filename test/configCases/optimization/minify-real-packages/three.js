import {
	Box3,
	BoxGeometry,
	Matrix4,
	Object3D,
	Quaternion,
	Ray,
	Vector3
} from "three";

it("three composes and inverts a scene transform", () => {
	const rotation = new Quaternion().setFromAxisAngle(
		new Vector3(0, 0, 1),
		Math.PI / 2
	);
	const matrix = new Matrix4().compose(
		new Vector3(10, 20, 30),
		rotation,
		new Vector3(2, 2, 2)
	);
	const point = new Vector3(1, 0, 0).applyMatrix4(matrix);
	expect(point.x).toBeCloseTo(10);
	expect(point.y).toBeCloseTo(22);
	expect(point.z).toBeCloseTo(30);
	point.applyMatrix4(matrix.clone().invert());
	expect(point.distanceTo(new Vector3(1, 0, 0))).toBeCloseTo(0);
});

it("three computes geometry bounds and ray intersections", () => {
	const geometry = new BoxGeometry(2, 4, 6);
	geometry.computeBoundingBox();
	expect(geometry.boundingBox.min.toArray()).toEqual([-1, -2, -3]);
	expect(geometry.boundingBox.max.toArray()).toEqual([1, 2, 3]);
	const ray = new Ray(new Vector3(-5, 0, 0), new Vector3(1, 0, 0));
	expect(
		ray
			.intersectBox(
				new Box3(new Vector3(-1, -2, -3), new Vector3(1, 2, 3)),
				new Vector3()
			)
			.toArray()
	).toEqual([-1, 0, 0]);
	geometry.dispose();
});

it("three propagates parent transforms to children", () => {
	const parent = new Object3D();
	const child = new Object3D();
	parent.position.set(1, 2, 3);
	child.position.set(4, 5, 6);
	parent.add(child);
	parent.updateMatrixWorld(true);
	expect(child.getWorldPosition(new Vector3()).toArray()).toEqual([5, 7, 9]);
	expect(child.clone().position.toArray()).toEqual([4, 5, 6]);
});
