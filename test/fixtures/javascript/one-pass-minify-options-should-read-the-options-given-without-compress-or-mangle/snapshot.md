## tokenizes: tokens

```
comment[0,8|2,6|0,2]/* var[9,12] name[13,14] =[15,16] num[17,18] ;[18,19] name[20,21] ([21,22] name[22,23] )[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body[0]: VariableDeclaration[9,19] kind="var"
    declarations: VariableDeclarator[13,18]
      id: Identifier[13,14] name="x"
      init: Literal[17,18] value=1 raw="1"
  body[1]: ExpressionStatement[20,24]
    expression: CallExpression[20,24]
      callee: Identifier[20,21] name="f"
      arguments: Identifier[22,23] name="x"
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

## prints {"mode":"minify","format":{"comments":"some"}}: code

```
/*! a */var x=1;f(x);
```

## prints {"mode":"copy"}: code

```
/*! a */ var x = 1; f(x)
```
