## tokenizes: tokens

```
[[0,1] name[1,2] ([2,3] )[3,4] ,[4,5] ...[5,8] [[8,9] name[9,10] ([10,11] )[11,12] ,[12,13] [[13,14] ...[14,17] [[17,18] name[18,19] ([19,20] )[20,21] ][21,22] ][22,23] ][23,24] ,[24,25] num[25,26] ][26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: ArrayExpression[0,27]
      elements[0]: CallExpression[1,4]
        callee: Identifier[1,2] name="f"
      elements[1]: SpreadElement[5,24]
        argument: ArrayExpression[8,24]
          elements[0]: CallExpression[9,12]
            callee: Identifier[9,10] name="g"
          elements[1]: ArrayExpression[13,23]
            elements: SpreadElement[14,22]
              argument: ArrayExpression[17,22]
                elements: CallExpression[18,21]
                  callee: Identifier[18,19] name="h"
      elements[2]: Literal[25,26] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
[f(), ...[g(), [...[h()]]], 1];
```

## prints {"mode":"minify"}: code

```
[f(),...[g(),[...[h()]]],1];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
f(),g(),h();
```

## prints {"mode":"copy"}: code

```
[f(),...[g(),[...[h()]]],1]
```
