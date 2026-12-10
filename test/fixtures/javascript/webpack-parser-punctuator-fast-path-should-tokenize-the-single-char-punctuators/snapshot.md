## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ,[3,4] [[5,6] name[6,7] ][7,8] ,[8,9] {[10,11] name[12,13] :[13,14] num[15,16] }[17,18] )[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,20]
    expression: CallExpression[0,19]
      callee: Identifier[0,1] name="f"
      arguments[0]: Identifier[2,3] name="a"
      arguments[1]: ArrayExpression[5,8]
        elements: Identifier[6,7] name="b"
      arguments[2]: ObjectExpression[10,18]
        properties: Property[12,16] kind="init"
          key: Identifier[12,13] name="c"
          value: Literal[15,16] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
f(a, [ b ], {c: 1});
```

## prints {"mode":"minify"}: code

```
f(a,[b],{c:1});
```
