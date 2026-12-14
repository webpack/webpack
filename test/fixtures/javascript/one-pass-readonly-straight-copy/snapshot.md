## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] name[21,24] name[25,26] =[27,28] num[29,30] ;[30,31] name[33,36] name[37,38] =[39,40] num[41,42] ;[42,43] name[45,46] _=[47,49] name[50,51] ;[51,52] name[54,55] _=[56,58] num[59,60] ;[60,61] name[63,66] name[67,68] =[69,70] name[71,72] ;[72,73] name[75,82] .[82,83] name[83,86] ([86,87] name[87,88] ,[88,89] name[90,91] ,[91,92] name[93,94] )[94,95] ;[95,96] }[97,98] name[99,105] ([105,106] )[106,107] ;[107,108] end=109
```

## parses: tree

```
Program[0,109] sourceType="module"
  body[0]: FunctionDeclaration[0,98]
    id: Identifier[9,15] name="source"
    body: BlockStatement[18,98]
      body[0]: VariableDeclaration[21,31] kind="let"
        declarations: VariableDeclarator[25,30]
          id: Identifier[25,26] name="c"
          init: Literal[29,30] value=0 raw="0"
      body[1]: VariableDeclaration[33,43] kind="let"
        declarations: VariableDeclarator[37,42]
          id: Identifier[37,38] name="a"
          init: Literal[41,42] value=1 raw="1"
      body[2]: ExpressionStatement[45,52]
        expression: AssignmentExpression[45,51] operator="+="
          left: Identifier[45,46] name="c"
          right: Identifier[50,51] name="a"
      body[3]: ExpressionStatement[54,61]
        expression: AssignmentExpression[54,60] operator="+="
          left: Identifier[54,55] name="a"
          right: Literal[59,60] value=5 raw="5"
      body[4]: VariableDeclaration[63,73] kind="let"
        declarations: VariableDeclarator[67,72]
          id: Identifier[67,68] name="b"
          init: Identifier[71,72] name="c"
      body[5]: ExpressionStatement[75,96]
        expression: CallExpression[75,95]
          callee: MemberExpression[75,86]
            object: Identifier[75,82] name="console"
            property: Identifier[83,86] name="log"
          arguments[0]: Identifier[87,88] name="a"
          arguments[1]: Identifier[90,91] name="b"
          arguments[2]: Identifier[93,94] name="c"
  body[1]: ExpressionStatement[99,108]
    expression: CallExpression[99,107]
      callee: Identifier[99,105] name="source"
```

## prints {"mode":"beautify"}: code

```
function source() {
  let c = 0;
  let a = 1;
  c += a;
  a += 5;
  let b = c;
  console.log(a, b, c);
}
source();
```

## prints {"mode":"minify"}: code

```
function source(){let c=0;let a=1;c+=a;a+=5;let b=c;console.log(a,b,c)}source();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function source(){console.log(6,1,1)}source();
```

## prints {"mode":"copy"}: code

```
function source() {
	let c = 0;
	let a = 1;
	c += a;
	a += 5;
	let b = c;
	console.log(a, b, c);
}
source();

```
