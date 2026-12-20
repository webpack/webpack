## tokenizes: tokens

```
var[0,3] name[4,12] =[13,14] num[15,16] ;[16,17] name[18,22] ([22,23] name[23,31] )[31,32] ;[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,12] name="longName"
      init: Literal[15,16] value=1 raw="1"
  body[1]: ExpressionStatement[18,33]
    expression: CallExpression[18,32]
      callee: Identifier[18,22] name="sink"
      arguments: Identifier[23,31] name="longName"
```

## prints {"mode":"beautify"}: code

```
var longName = 1;
sink(longName);
```

## prints {"mode":"minify"}: code

```
var longName=1;sink(longName);
```

## prints {"mode":"copy"}: code

```
var longName = 1; sink(longName);
```
