## tokenizes: tokens

```
const[0,5] name[6,10] =[11,12] string[13,21|14,20]="active" ;[21,22] function[23,31] name[32,40] ([40,41] )[41,42] {[43,44] switch[46,52] ([53,54] name[54,58] )[58,59] {[60,61] case[64,68] string[69,77|70,76]="active" :[77,78] return[82,88] name[89,94] ;[94,95] }[97,98] var[100,103] name[104,109] =[110,111] num[112,113] ;[113,114] }[115,116] name[117,124] .[124,125] name[125,128] ([128,129] name[129,137] ([137,138] )[138,139] )[139,140] ;[140,141] end=142
```

## parses: tree

```
Program[0,142] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="const"
    declarations: VariableDeclarator[6,21]
      id: Identifier[6,10] name="mode"
      init: Literal[13,21] value="active" raw="\"active\""
  body[1]: FunctionDeclaration[23,116]
    id: Identifier[32,40] name="hoisting"
    body: BlockStatement[43,116]
      body[0]: SwitchStatement[46,98]
        discriminant: Identifier[54,58] name="mode"
        cases: SwitchCase[64,95]
          test: Literal[69,77] value="active" raw="\"active\""
          consequent: ReturnStatement[82,95]
            argument: Identifier[89,94] name="later"
      body[1]: VariableDeclaration[100,114] kind="var"
        declarations: VariableDeclarator[104,113]
          id: Identifier[104,109] name="later"
          init: Literal[112,113] value=1 raw="1"
  body[2]: ExpressionStatement[117,141]
    expression: CallExpression[117,140]
      callee: MemberExpression[117,128]
        object: Identifier[117,124] name="console"
        property: Identifier[125,128] name="log"
      arguments: CallExpression[129,139]
        callee: Identifier[129,137] name="hoisting"
```

## prints {"mode":"beautify"}: code

```
const mode = "active";
function hoisting() {
  switch (mode) {
    case "active":
      return later;
  }
  var later = 1;
}
console.log(hoisting());
```

## prints {"mode":"minify"}: code

```
const mode="active";function hoisting(){switch(mode){case"active":return later}var later=1}console.log(hoisting());
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
console.log(void 0);
```

## prints {"mode":"copy"}: code

```
const mode = "active";
function hoisting() {
	switch (mode) {
		case "active":
			return later;
	}
	var later = 1;
}
console.log(hoisting());

```
