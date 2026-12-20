## tokenizes: tokens

```
name[0,1] ([1,2] ...[2,5] [[5,6] num[6,7] ,[7,8] ...[8,11] [[11,12] num[12,13] ,[13,14] num[14,15] ][15,16] ][16,17] )[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: CallExpression[0,18]
      callee: Identifier[0,1] name="f"
      arguments: SpreadElement[2,17]
        argument: ArrayExpression[5,17]
          elements[0]: Literal[6,7] value=1 raw="1"
          elements[1]: SpreadElement[8,16]
            argument: ArrayExpression[11,16]
              elements[0]: Literal[12,13] value=2 raw="2"
              elements[1]: Literal[14,15] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
f(...[1, ...[2, 3]]);
```

## prints {"mode":"minify"}: code

```
f(...[1,...[2,3]]);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
f(1,2,3);
```

## prints {"mode":"copy"}: code

```
f(...[1,...[2,3]])
```
