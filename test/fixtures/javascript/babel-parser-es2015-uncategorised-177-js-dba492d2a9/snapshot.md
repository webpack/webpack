## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] ...[4,7] name[7,8] )[8,9] =>[10,12] {[13,14] }[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: ArrowFunctionExpression[0,15]
      params[0]: Identifier[1,2] name="a"
      params[1]: RestElement[4,8]
        argument: Identifier[7,8] name="b"
      body: BlockStatement[13,15]
```

## prints {"mode":"beautify"}: code

```
(a, ...b) => {};
```

## prints {"mode":"minify"}: code

```
(a,...b)=>{};
```

## prints {"mode":"copy"}: code

```
(a, ...b) => {}
```
