## tokenizes: tokens

```
([0,1] function[1,9] *[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] ,[15,16] name[17,18] )[18,19] {[20,21] }[21,22] )[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: FunctionExpression[1,22] generator
      params[0]: Identifier[11,12] name="x"
      params[1]: Identifier[14,15] name="y"
      params[2]: Identifier[17,18] name="z"
      body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
(function* (x, y, z) {});
```

## prints {"mode":"minify"}: code

```
(function*(x,y,z){});
```

## prints {"mode":"copy"}: code

```
(function*(x, y, z) {})

```
