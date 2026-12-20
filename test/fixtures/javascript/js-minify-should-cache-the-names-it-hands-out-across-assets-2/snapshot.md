## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] string[13,21|14,20]="cached" ;[21,22] name[23,27] ([27,28] name[28,34] )[34,35] ;[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,10] name="shared"
      init: Literal[13,21] value="cached" raw="\"cached\""
  body[1]: ExpressionStatement[23,36]
    expression: CallExpression[23,35]
      callee: Identifier[23,27] name="sink"
      arguments: Identifier[28,34] name="shared"
```

## prints {"mode":"beautify"}: code

```
var shared = "cached";
sink(shared);
```

## prints {"mode":"minify"}: code

```
var shared="cached";sink(shared);
```

## prints {"mode":"copy"}: code

```
var shared = "cached"; sink(shared);
```
