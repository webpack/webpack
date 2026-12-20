## tokenizes: tokens

```
([0,1] ...[1,4] [[4,5] name[5,6] ,[6,7] name[8,9] ][9,10] )[10,11] =>[12,14] {[15,16] }[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ArrowFunctionExpression[0,17]
      params: RestElement[1,10]
        argument: ArrayPattern[4,10]
          elements[0]: Identifier[5,6] name="a"
          elements[1]: Identifier[8,9] name="b"
      body: BlockStatement[15,17]
```

## prints {"mode":"beautify"}: code

```
(...[a, b]) => {};
```

## prints {"mode":"minify"}: code

```
(...[a,b])=>{};
```

## prints {"mode":"copy"}: code

```
(...[a, b]) => {}
```
