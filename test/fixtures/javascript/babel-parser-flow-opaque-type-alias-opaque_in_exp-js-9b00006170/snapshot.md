## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] num[13,14] ;[14,15] name[16,22] _=[23,25] num[26,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,10] name="opaque"
      init: Literal[13,14] value=0 raw="0"
  body[1]: ExpressionStatement[16,28]
    expression: AssignmentExpression[16,27] operator="+="
      left: Identifier[16,22] name="opaque"
      right: Literal[26,27] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
var opaque = 0;
opaque += 4;
```

## prints {"mode":"minify"}: code

```
var opaque=0;opaque+=4;
```

## prints {"mode":"copy"}: code

```
var opaque = 0;
opaque += 4;

```
