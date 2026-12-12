## tokenizes: tokens

```
([0,1] function[1,9] name[10,11] ([11,12] [[12,13] name[14,15] ,[15,16] name[17,18] ][19,20] )[20,21] {[21,22] }[22,23] )[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: FunctionExpression[1,23]
      id: Identifier[10,11] name="x"
      params: ArrayPattern[12,20]
        elements[0]: Identifier[14,15] name="a"
        elements[1]: Identifier[17,18] name="b"
      body: BlockStatement[21,23]
```

## prints {"mode":"beautify"}: code

```
(function x([a, b]) {});
```

## prints {"mode":"minify"}: code

```
(function x([a,b]){});
```

## prints {"mode":"copy"}: code

```
(function x([ a, b ]){})
```
