## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] return[22,28] num[29,30] ;[30,31] }[32,33] for[34,37] ([38,39] var[39,42] name[43,44] =[45,46] num[47,48] ;[48,49] name[50,51] ([51,52] )[52,53] ;[53,54] )[55,56] name[57,58] ([58,59] name[59,60] )[60,61] ;[61,62] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,33]
      body[0]: ExpressionStatement[16,20]
        expression: CallExpression[16,19]
          callee: Identifier[16,17] name="g"
      body[1]: ReturnStatement[22,31]
        argument: Literal[29,30] value=0 raw="0"
  body[1]: ForStatement[34,62]
    init: VariableDeclaration[39,48] kind="var"
      declarations: VariableDeclarator[43,48]
        id: Identifier[43,44] name="i"
        init: Literal[47,48] value=0 raw="0"
    test: CallExpression[50,53]
      callee: Identifier[50,51] name="m"
    body: ExpressionStatement[57,62]
      expression: CallExpression[57,61]
        callee: Identifier[57,58] name="x"
        arguments: Identifier[59,60] name="i"
```

## prints {"mode":"beautify"}: code

```
function m() {
  g();
  return 0;
}
for (var i = 0; m();) x(i);
```

## prints {"mode":"minify"}: code

```
function m(){g();return 0}for(var i=0;m();)x(i);
```

## prints {"mode":"copy"}: code

```
function m() {
	g();
	return 0;
}
for (var i = 0; m(); ) x(i);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
g();
```
