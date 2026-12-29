## tokenizes: tokens

```
export[0,6] function[7,15] name[16,20] ([20,21] )[21,22] {[23,24] var[26,29] name[30,36] ;[36,37] const[39,44] name[45,51] =[52,53] {[54,55] name[58,61] name[62,67] ([67,68] )[68,69] {[70,71] name[75,82] .[82,83] name[83,86] ([86,87] string[87,92|88,91]="get" )[92,93] ;[93,94] return[98,104] null[105,109] ;[109,110] }[113,114] }[116,117] ;[117,118] return[120,126] ([127,128] ([128,129] name[129,135] =[136,137] name[138,144] .[144,145] name[145,150] )[150,151] ==/!=/===/!==[152,155] null[156,160] ||[161,163] name[164,170] ==/!=/===/!==[171,174] void[175,179] num[180,181] )[181,182] &&[183,185] num[186,187] ;[187,188] }[189,190] name[191,198] .[198,199] name[199,202] ([202,203] name[203,207] ([207,208] )[208,209] )[209,210] ;[210,211] end=212
```

## parses: tree

```
Program[0,212] sourceType="module"
  body[0]: ExportNamedDeclaration[0,190]
    declaration: FunctionDeclaration[7,190]
      id: Identifier[16,20] name="read"
      body: BlockStatement[23,190]
        body[0]: VariableDeclaration[26,37] kind="var"
          declarations: VariableDeclarator[30,36]
            id: Identifier[30,36] name="cached"
        body[1]: VariableDeclaration[39,118] kind="const"
          declarations: VariableDeclarator[45,117]
            id: Identifier[45,51] name="record"
            init: ObjectExpression[54,117]
              properties: Property[58,114] kind="get"
                key: Identifier[62,67] name="value"
                value: FunctionExpression[67,114]
                  body: BlockStatement[70,114]
                    body[0]: ExpressionStatement[75,94]
                      expression: CallExpression[75,93]
                        callee: MemberExpression[75,86]
                          object: Identifier[75,82] name="console"
                          property: Identifier[83,86] name="log"
                        arguments: Literal[87,92] value="get" raw="\"get\""
                    body[1]: ReturnStatement[98,110]
                      argument: Literal[105,109] raw="null"
        body[2]: ReturnStatement[120,188]
          argument: LogicalExpression[127,187] operator="&&"
            left: LogicalExpression[128,181] operator="||"
              left: BinaryExpression[128,160] operator="==="
                left: AssignmentExpression[129,150] operator="="
                  left: Identifier[129,135] name="cached"
                  right: MemberExpression[138,150]
                    object: Identifier[138,144] name="record"
                    property: Identifier[145,150] name="value"
                right: Literal[156,160] raw="null"
              right: BinaryExpression[164,181] operator="==="
                left: Identifier[164,170] name="cached"
                right: UnaryExpression[175,181] prefix operator="void"
                  argument: Literal[180,181] value=0 raw="0"
            right: Literal[186,187] value=1 raw="1"
  body[1]: ExpressionStatement[191,211]
    expression: CallExpression[191,210]
      callee: MemberExpression[191,202]
        object: Identifier[191,198] name="console"
        property: Identifier[199,202] name="log"
      arguments: CallExpression[203,209]
        callee: Identifier[203,207] name="read"
```

## prints {"mode":"beautify"}: code

```
export function read() {
  var cached;
  const record = {
    get value() {
      console.log("get");
      return null;
    },
  };
  return ((cached = record.value) === null || cached === void 0) && 1;
}
console.log(read());
```

## prints {"mode":"minify"}: code

```
export function read(){var cached;const record={get value(){console.log("get");return null}};return((cached=record.value)===null||cached===void 0)&&1}console.log(read());
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
export function read(){return{get value(){return console.log("get"),null}}.value==null&&1}console.log(read());
```

## prints {"mode":"copy"}: code

```
export function read() {
	var cached;
	const record = {
		get value() {
			console.log("get");
			return null;
		}
	};
	return ((cached = record.value) === null || cached === void 0) && 1;
}
console.log(read());

```
