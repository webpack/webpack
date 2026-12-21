## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,21] ([21,22] )[22,23] {[24,25] name[27,28] ++/--[28,30] ;[30,31] return[33,39] num[40,41] ;[41,42] }[43,44] name[45,46] ([46,47] name[47,48] ([48,49] )[49,50] ?[51,52] name[53,54] :[55,56] name[57,58] )[58,59] ;[59,60] name[61,62] ([62,63] name[63,64] )[64,65] ;[65,66] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="n"
      init: Literal[8,9] value=0 raw="0"
  body[1]: FunctionDeclaration[11,44]
    id: Identifier[20,21] name="m"
    body: BlockStatement[24,44]
      body[0]: ExpressionStatement[27,31]
        expression: UpdateExpression[27,30] operator="++"
          argument: Identifier[27,28] name="n"
      body[1]: ReturnStatement[33,42]
        argument: Literal[40,41] value=1 raw="1"
  body[2]: ExpressionStatement[45,60]
    expression: CallExpression[45,59]
      callee: Identifier[45,46] name="f"
      arguments: ConditionalExpression[47,58]
        test: CallExpression[47,50]
          callee: Identifier[47,48] name="m"
        consequent: Identifier[53,54] name="a"
        alternate: Identifier[57,58] name="b"
  body[3]: ExpressionStatement[61,66]
    expression: CallExpression[61,65]
      callee: Identifier[61,62] name="g"
      arguments: Identifier[63,64] name="n"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
function m() {
  n++;
  return 1;
}
f(m() ? a : b);
g(n);
```

## prints {"mode":"minify"}: code

```
var n=0;function m(){n++;return 1}f(m()?a:b);g(n);
```

## prints {"mode":"copy"}: code

```
var n = 0;
function m() {
	n++;
	return 1;
}
f(m() ? a : b);
g(n);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
var n=0;f((n++,a)),g(n);
```
