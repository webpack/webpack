## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] const[22,27] name[28,33] =[34,35] ([36,37] )[37,38] =>[39,41] null[42,46] ;[46,47] const[49,54] name[55,59] =[60,61] ([62,63] )[63,64] =>[65,67] name[68,73] ;[73,74] name[76,83] .[83,84] name[84,87] ([87,88] name[88,92] ([92,93] )[93,94] ==/!=/===/!==[95,98] name[99,103] ([103,104] )[104,105] ,[105,106] name[107,111] ([111,112] )[112,113] ==/!=/===/!==[114,117] name[118,122] ([122,123] )[123,124] )[124,125] ;[125,126] }[127,128] name[129,136] ([136,137] )[137,138] ;[138,139] name[140,147] ([147,148] )[148,149] ;[149,150] end=151
```

## parses: tree

```
Program[0,151] sourceType="module"
  body[0]: FunctionDeclaration[0,128]
    id: Identifier[9,16] name="compare"
    body: BlockStatement[19,128]
      body[0]: VariableDeclaration[22,47] kind="const"
        declarations: VariableDeclarator[28,46]
          id: Identifier[28,33] name="value"
          init: ArrowFunctionExpression[36,46] expression
            body: Literal[42,46] raw="null"
      body[1]: VariableDeclaration[49,74] kind="const"
        declarations: VariableDeclarator[55,73]
          id: Identifier[55,59] name="read"
          init: ArrowFunctionExpression[62,73] expression
            body: Identifier[68,73] name="value"
      body[2]: ExpressionStatement[76,126]
        expression: CallExpression[76,125]
          callee: MemberExpression[76,87]
            object: Identifier[76,83] name="console"
            property: Identifier[84,87] name="log"
          arguments[0]: BinaryExpression[88,105] operator="==="
            left: CallExpression[88,94]
              callee: Identifier[88,92] name="read"
            right: CallExpression[99,105]
              callee: Identifier[99,103] name="read"
          arguments[1]: BinaryExpression[107,124] operator="!=="
            left: CallExpression[107,113]
              callee: Identifier[107,111] name="read"
            right: CallExpression[118,124]
              callee: Identifier[118,122] name="read"
  body[1]: ExpressionStatement[129,139]
    expression: CallExpression[129,138]
      callee: Identifier[129,136] name="compare"
  body[2]: ExpressionStatement[140,150]
    expression: CallExpression[140,149]
      callee: Identifier[140,147] name="compare"
```

## prints {"mode":"beautify"}: code

```
function compare() {
  const value = () => null;
  const read = () => value;
  console.log(read() === read(), read() !== read());
}
compare();
compare();
```

## prints {"mode":"minify"}: code

```
function compare(){const value=()=>null;const read=()=>value;console.log(read()===read(),read()!==read())}compare();compare();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true}: code

```
function compare(){console.log(!0,!1)}compare();compare();
```

## prints {"mode":"copy"}: code

```
function compare() {
	const value = () => null;
	const read = () => value;
	console.log(read() === read(), read() !== read());
}
compare();
compare();

```
