## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,21] ([21,22] )[22,23] {[24,25] name[27,28] ++/--[28,30] ;[30,31] return[33,39] num[40,41] ;[41,42] }[43,44] name[45,46] ([46,47] [[47,48] name[48,49] ([49,50] )[50,51] ][51,52] ?[53,54] name[55,56] :[57,58] name[59,60] )[60,61] ;[61,62] name[63,64] ([64,65] name[65,66] )[66,67] ;[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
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
  body[2]: ExpressionStatement[45,62]
    expression: CallExpression[45,61]
      callee: Identifier[45,46] name="f"
      arguments: ConditionalExpression[47,60]
        test: ArrayExpression[47,52]
          elements: CallExpression[48,51]
            callee: Identifier[48,49] name="m"
        consequent: Identifier[55,56] name="a"
        alternate: Identifier[59,60] name="b"
  body[3]: ExpressionStatement[63,68]
    expression: CallExpression[63,67]
      callee: Identifier[63,64] name="g"
      arguments: Identifier[65,66] name="n"
```

## prints {"mode":"beautify"}: code

```
var n = 0;
function m() {
  n++;
  return 1;
}
f([m()] ? a : b);
g(n);
```

## prints {"mode":"minify"}: code

```
var n=0;function m(){n++;return 1}f([m()]?a:b);g(n);
```

## prints {"mode":"copy"}: code

```
var n = 0;
function m() {
	n++;
	return 1;
}
f([m()] ? a : b);
g(n);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
var n=0;f((n++,a)),g(n);
```
