## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] )[14,15] {[16,17] for[19,22] ([23,24] var[24,27] name[28,35] =[36,37] [[38,39] num[39,40] ,[40,41] num[42,43] ][43,44] ;[44,45] false[46,51] ;[51,52] )[52,53] {[54,55] var[58,61] name[62,66] =[67,68] num[69,70] ;[70,71] }[73,74] return[76,82] [[83,84] name[84,88] ,[88,89] name[90,97] ][97,98] ;[98,99] }[100,101] name[102,109] .[109,110] name[110,113] ([113,114] name[114,118] .[118,119] name[119,128] ([128,129] name[129,133] ([133,134] )[134,135] )[135,136] )[136,137] ;[137,138] end=139
```

## parses: tree

```
Program[0,139] sourceType="module"
  body[0]: FunctionDeclaration[0,101]
    id: Identifier[9,13] name="read"
    body: BlockStatement[16,101]
      body[0]: ForStatement[19,74]
        init: VariableDeclaration[24,44] kind="var"
          declarations: VariableDeclarator[28,44]
            id: Identifier[28,35] name="samples"
            init: ArrayExpression[38,44]
              elements[0]: Literal[39,40] value=1 raw="1"
              elements[1]: Literal[42,43] value=2 raw="2"
        test: Literal[46,51] value=false raw="false"
        body: BlockStatement[54,74]
          body: VariableDeclaration[58,71] kind="var"
            declarations: VariableDeclarator[62,70]
              id: Identifier[62,66] name="item"
              init: Literal[69,70] value=1 raw="1"
      body[1]: ReturnStatement[76,99]
        argument: ArrayExpression[83,98]
          elements[0]: Identifier[84,88] name="item"
          elements[1]: Identifier[90,97] name="samples"
  body[1]: ExpressionStatement[102,138]
    expression: CallExpression[102,137]
      callee: MemberExpression[102,113]
        object: Identifier[102,109] name="console"
        property: Identifier[110,113] name="log"
      arguments: CallExpression[114,136]
        callee: MemberExpression[114,128]
          object: Identifier[114,118] name="JSON"
          property: Identifier[119,128] name="stringify"
        arguments: CallExpression[129,135]
          callee: Identifier[129,133] name="read"
```

## prints {"mode":"beautify"}: code

```
function read() {
  for (var samples = [1, 2]; false;) {
    var item = 1;
  }
  return [item, samples];
}
console.log(JSON.stringify(read()));
```

## prints {"mode":"minify"}: code

```
function read(){for(var samples=[1,2];false;){var item=1}return[item,samples]}console.log(JSON.stringify(read()));
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
console.log(JSON.stringify([void 0,[1,2]]));
```

## prints {"mode":"copy"}: code

```
function read() {
	for (var samples = [1, 2]; false;) {
		var item = 1;
	}
	return [item, samples];
}
console.log(JSON.stringify(read()));

```
