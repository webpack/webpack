## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] name[7,8] =[9,10] name[11,12] ||[13,15] num[16,17] ;[17,18] var[19,22] name[23,24] ;[24,25] name[26,27] =[28,29] name[30,31] +/-[32,33] num[34,35] ;[35,36] function[37,45] name[46,47] ([47,48] name[48,49] )[49,50] {[51,52] var[54,57] name[58,59] ;[59,60] name[62,63] =[64,65] name[66,67] ??[68,70] num[71,72] ;[72,73] name[75,78] name[79,80] ;[80,81] name[83,84] =[85,86] name[87,88] ||[89,91] num[92,93] ;[93,94] return[96,102] [[103,104] name[104,105] ,[105,106] name[107,108] ][108,109] ;[109,110] }[111,112] end=113
```

## parses: tree

```
Program[0,113] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
  body[1]: ExpressionStatement[7,18]
    expression: AssignmentExpression[7,17] operator="="
      left: Identifier[7,8] name="x"
      right: LogicalExpression[11,17] operator="||"
        left: Identifier[11,12] name="x"
        right: Literal[16,17] value=1 raw="1"
  body[2]: VariableDeclaration[19,25] kind="var"
    declarations: VariableDeclarator[23,24]
      id: Identifier[23,24] name="y"
  body[3]: ExpressionStatement[26,36]
    expression: AssignmentExpression[26,35] operator="="
      left: Identifier[26,27] name="y"
      right: BinaryExpression[30,35] operator="+"
        left: Identifier[30,31] name="y"
        right: Literal[34,35] value=1 raw="1"
  body[4]: FunctionDeclaration[37,112]
    id: Identifier[46,47] name="f"
    params: Identifier[48,49] name="a"
    body: BlockStatement[51,112]
      body[0]: VariableDeclaration[54,60] kind="var"
        declarations: VariableDeclarator[58,59]
          id: Identifier[58,59] name="a"
      body[1]: ExpressionStatement[62,73]
        expression: AssignmentExpression[62,72] operator="="
          left: Identifier[62,63] name="a"
          right: LogicalExpression[66,72] operator="??"
            left: Identifier[66,67] name="a"
            right: Literal[71,72] value=2 raw="2"
      body[2]: VariableDeclaration[75,81] kind="let"
        declarations: VariableDeclarator[79,80]
          id: Identifier[79,80] name="b"
      body[3]: ExpressionStatement[83,94]
        expression: AssignmentExpression[83,93] operator="="
          left: Identifier[83,84] name="b"
          right: LogicalExpression[87,93] operator="||"
            left: Identifier[87,88] name="b"
            right: Literal[92,93] value=3 raw="3"
      body[4]: ReturnStatement[96,110]
        argument: ArrayExpression[103,109]
          elements[0]: Identifier[104,105] name="a"
          elements[1]: Identifier[107,108] name="b"
```

## prints {"mode":"beautify"}: code

```
var x;
x = x || 1;
var y;
y = y + 1;
function f(a) {
  var a;
  a = a ?? 2;
  let b;
  b = b || 3;
  return [a, b];
}
```

## prints {"mode":"minify"}: code

```
var x;x=x||1;var y;y=y+1;function f(a){var a;a=a??2;let b;b=b||3;return[a,b]}
```

## prints {"mode":"minify","compress":{"toplevel":false,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var x=x||1,y;y+=1;function f(a){a=a??2;let b;return b=b||3,[a,b]}
```

## prints {"mode":"copy"}: code

```
var x;
x = x || 1;
var y;
y = y + 1;
function f(a) {
	var a;
	a = a ?? 2;
	let b;
	b = b || 3;
	return [a, b];
}

```
