## tokenizes: tokens

```
([0,1] function[1,9] name[10,11] ([11,12] {[12,13] name[14,15] ,[15,16] name[17,18] }[19,20] )[20,21] {[21,22] }[22,23] )[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: FunctionExpression[1,23]
      id: Identifier[10,11] name="x"
      params: ObjectPattern[12,20]
        properties[0]: Property[14,15] shorthand kind="init"
          key: Identifier[14,15] name="a"
          value: Identifier[14,15] name="a"
        properties[1]: Property[17,18] shorthand kind="init"
          key: Identifier[17,18] name="b"
          value: Identifier[17,18] name="b"
      body: BlockStatement[21,23]
```

## prints {"mode":"beautify"}: code

```
(function x({ a, b }) {});
```

## prints {"mode":"minify"}: code

```
(function x({a,b}){});
```

## prints {"mode":"copy"}: code

```
(function x({ a, b }){})
```
