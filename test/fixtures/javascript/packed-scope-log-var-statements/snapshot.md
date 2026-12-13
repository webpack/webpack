## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] name[8,9] ;[9,10] name[11,12] ([12,13] name[13,14] )[14,15] ;[15,16] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="b"
      init: Identifier[8,9] name="c"
  body[1]: ExpressionStatement[11,16]
    expression: CallExpression[11,15]
      callee: Identifier[11,12] name="d"
      arguments: Identifier[13,14] name="b"
```

## prints {"mode":"beautify"}: code

```
var b = c;
d(b);
```

## prints {"mode":"minify"}: code

```
var b=c;d(b);
```

## prints {"mode":"copy"}: code

```
var b = c;
d(b);

```
