## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] ...[4,7] [[7,8] name[8,9] ][9,10] )[10,11] =>[12,14] {[15,16] }[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: ArrowFunctionExpression[0,17]
      params[0]: Identifier[1,2] name="a"
      params[1]: RestElement[4,10]
        argument: ArrayPattern[7,10]
          elements: Identifier[8,9] name="b"
      body: BlockStatement[15,17]
```

## prints {"mode":"beautify"}: code

```
(a, ...[b]) => {};
```

## prints {"mode":"minify"}: code

```
(a,...[b])=>{};
```

## prints {"mode":"copy"}: code

```
(a, ...[b]) => {}
```
