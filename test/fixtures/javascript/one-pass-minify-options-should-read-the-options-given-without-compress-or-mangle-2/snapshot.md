## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,12] ([12,13] name[13,14] )[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="x"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[11,15]
    expression: CallExpression[11,15]
      callee: Identifier[11,12] name="f"
      arguments: Identifier[13,14] name="x"
```

## prints {"mode":"beautify"}: code

```
var x = 1;
f(x);
```

## prints {"mode":"minify"}: code

```
var x=1;f(x);
```

## prints {"mode":"minify","toplevel":true}: code

```
var x=1;f(x);
```

## prints {"mode":"copy"}: code

```
var x = 1; f(x)
```
