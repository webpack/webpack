## tokenizes: tokens

```
for[0,3] ([4,5] var[5,8] name[9,10] =[11,12] num[13,14] ;[14,15] ([16,17] name[17,18] ([18,19] )[19,20] ,[20,21] num[22,23] )[23,24] ;[24,25] name[26,27] ++/--[27,29] )[29,30] name[31,32] ([32,33] name[33,34] )[34,35] ;[35,36] name[37,38] ([38,39] )[39,40] ;[40,41] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: ForStatement[0,36]
    init: VariableDeclaration[5,14] kind="var"
      declarations: VariableDeclarator[9,14]
        id: Identifier[9,10] name="i"
        init: Literal[13,14] value=0 raw="0"
    test: SequenceExpression[17,23]
      expressions[0]: CallExpression[17,20]
        callee: Identifier[17,18] name="g"
      expressions[1]: Literal[22,23] value=0 raw="0"
    update: UpdateExpression[26,29] operator="++"
      argument: Identifier[26,27] name="i"
    body: ExpressionStatement[31,36]
      expression: CallExpression[31,35]
        callee: Identifier[31,32] name="x"
        arguments: Identifier[33,34] name="i"
  body[1]: ExpressionStatement[37,41]
    expression: CallExpression[37,40]
      callee: Identifier[37,38] name="k"
```

## prints {"mode":"beautify"}: code

```
for (var i = 0; g(), 0; i++) x(i);
k();
```

## prints {"mode":"minify"}: code

```
for(var i=0;g(),0;i++)x(i);k();
```

## prints {"mode":"copy"}: code

```
for (var i = 0; (g(), 0); i++) x(i);
k();

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
g(),k();
```
