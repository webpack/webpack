## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] return[22,28] num[29,30] ;[30,31] }[32,33] name[34,35] ([35,36] )[36,37] ;[37,38] for[39,42] ([43,44] var[44,47] name[48,49] =[50,51] num[52,53] ;[53,54] name[55,56] ([56,57] )[57,58] ;[58,59] name[60,61] ++/--[61,63] )[63,64] name[65,66] ([66,67] name[67,68] )[68,69] ;[69,70] name[71,72] ([72,73] )[73,74] ;[74,75] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body[0]: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,33]
      body[0]: ExpressionStatement[16,20]
        expression: CallExpression[16,19]
          callee: Identifier[16,17] name="g"
      body[1]: ReturnStatement[22,31]
        argument: Literal[29,30] value=0 raw="0"
  body[1]: ExpressionStatement[34,38]
    expression: CallExpression[34,37]
      callee: Identifier[34,35] name="a"
  body[2]: ForStatement[39,70]
    init: VariableDeclaration[44,53] kind="var"
      declarations: VariableDeclarator[48,53]
        id: Identifier[48,49] name="i"
        init: Literal[52,53] value=0 raw="0"
    test: CallExpression[55,58]
      callee: Identifier[55,56] name="m"
    update: UpdateExpression[60,63] operator="++"
      argument: Identifier[60,61] name="i"
    body: ExpressionStatement[65,70]
      expression: CallExpression[65,69]
        callee: Identifier[65,66] name="x"
        arguments: Identifier[67,68] name="i"
  body[3]: ExpressionStatement[71,75]
    expression: CallExpression[71,74]
      callee: Identifier[71,72] name="b"
```

## prints {"mode":"beautify"}: code

```
function m() {
  g();
  return 0;
}
a();
for (var i = 0; m(); i++) x(i);
b();
```

## prints {"mode":"minify"}: code

```
function m(){g();return 0}a();for(var i=0;m();i++)x(i);b();
```

## prints {"mode":"copy"}: code

```
function m() {
	g();
	return 0;
}
a();
for (var i = 0; m(); i++) x(i);
b();

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
a(),g(),b();
```
