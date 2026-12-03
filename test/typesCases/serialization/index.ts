// A plugin's serializer names the values it writes and reads in order; with
// no type argument the context takes any serializable value.
import type {
	ObjectDeserializerContext,
	ObjectSerializerContext
} from "webpack";

export const serialize = (
	context: ObjectSerializerContext<[string, number]>
) => {
	context.write("name").write(1);
	// @ts-expect-error the second value is a number
	context.write("name").write("1");
};

export const deserialize = (
	context: ObjectDeserializerContext<[string, number]>
): [string, number] => [context.read(), context.rest.read()];

export const serializeAny = (context: ObjectSerializerContext) => {
	context.write("name").write(1).write({ nested: true });
};

export const deserializeAny = (context: ObjectDeserializerContext) => {
	const value = context.read();
	// @ts-expect-error a read value is narrowed before use
	const name: string = value;
	return [name, value];
};
