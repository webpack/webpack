## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] for[5,8] ([9,10] var[10,13] name[14,15] =[16,17] num[18,19] ,[19,20] name[21,22] =[23,24] num[25,26] ;[26,27] num[28,29] ;[29,30] name[31,32] ++/--[32,34] )[34,35] name[36,37] ([37,38] name[38,39] ,[39,40] name[41,42] )[42,43] ;[43,44] name[45,46] ([46,47] )[47,48] ;[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="a"
  body[1]: ForStatement[5,44]
    init: VariableDeclaration[10,26] kind="var"
      declarations[0]: VariableDeclarator[14,19]
        id: Identifier[14,15] name="i"
        init: Literal[18,19] value=0 raw="0"
      declarations[1]: VariableDeclarator[21,26]
        id: Identifier[21,22] name="j"
        init: Literal[25,26] value=0 raw="0"
    test: Literal[28,29] value=0 raw="0"
    update: UpdateExpression[31,34] operator="++"
      argument: Identifier[31,32] name="j"
    body: ExpressionStatement[36,44]
      expression: CallExpression[36,43]
        callee: Identifier[36,37] name="x"
        arguments[0]: Identifier[38,39] name="i"
        arguments[1]: Identifier[41,42] name="j"
  body[2]: ExpressionStatement[45,49]
    expression: CallExpression[45,48]
      callee: Identifier[45,46] name="b"
```

## prints {"mode":"beautify"}: code

```
a();
for (var i = 0, j = 0; 0; j++) x(i, j);
b();
```

## prints {"mode":"minify"}: code

```
a();for(var i=0,j=0;0;j++)x(i,j);b();
```

## prints {"mode":"copy"}: code

```
a();
for (var i = 0, j = 0; 0; j++) x(i, j);
b();

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
a(),b();
```
