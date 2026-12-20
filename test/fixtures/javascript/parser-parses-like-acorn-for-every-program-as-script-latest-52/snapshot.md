## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] in[6,8] name[9,10] ;[10,11] for[12,15] ([16,17] var[17,20] name[21,22] =[23,24] ([25,26] name[26,27] in[28,30] name[31,32] )[32,33] ;[33,34] ;[35,36] )[36,37] break[38,43] ;[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,10] operator="in"
        left: Identifier[4,5] name="a"
        right: Identifier[9,10] name="b"
  body[1]: ForStatement[12,44]
    init: VariableDeclaration[17,33] kind="var"
      declarations: VariableDeclarator[21,33]
        id: Identifier[21,22] name="i"
        init: BinaryExpression[26,32] operator="in"
          left: Identifier[26,27] name="a"
          right: Identifier[31,32] name="b"
    body: BreakStatement[38,44]
```

## prints {"mode":"beautify"}: code

```
x = a in b;
for (var i = (a in b); ;) break;
```

## prints {"mode":"minify"}: code

```
x=a in b;for(var i=(a in b);;)break;
```

## prints {"mode":"copy"}: code

```
x = a in b; for (var i = (a in b); ;) break;
```
