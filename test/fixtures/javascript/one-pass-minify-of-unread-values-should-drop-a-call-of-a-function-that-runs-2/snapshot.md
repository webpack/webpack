## tokenizes: tokens

```
([0,1] ([1,2] name[2,3] ,[3,4] ...[4,7] name[7,8] )[8,9] =>[9,11] {[11,12] }[12,13] )[13,14] ([14,15] name[15,16] ,[16,17] name[17,18] )[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: CallExpression[0,19]
      callee: ArrowFunctionExpression[1,13]
        params[0]: Identifier[2,3] name="x"
        params[1]: RestElement[4,8]
          argument: Identifier[7,8] name="r"
        body: BlockStatement[11,13]
      arguments[0]: Identifier[15,16] name="a"
      arguments[1]: Identifier[17,18] name="b"
```

## prints {"mode":"beautify"}: code

```
((x, ...r) => {})(a, b);
```

## prints {"mode":"minify"}: code

```
((x,...r)=>{})(a,b);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
a,b;
```

## prints {"mode":"copy"}: code

```
((x,...r)=>{})(a,b)
```
