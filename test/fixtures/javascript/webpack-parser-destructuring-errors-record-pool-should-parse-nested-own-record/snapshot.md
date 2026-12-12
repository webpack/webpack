## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ([3,4] name[4,5] ([5,6] name[6,7] =[8,9] num[10,11] )[11,12] )[12,13] ,[13,14] [[15,16] name[16,17] =[18,19] num[20,21] ][21,22] =[23,24] name[25,26] )[26,27] ;[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: CallExpression[0,27]
      callee: Identifier[0,1] name="f"
      arguments[0]: CallExpression[2,13]
        callee: Identifier[2,3] name="g"
        arguments: CallExpression[4,12]
          callee: Identifier[4,5] name="h"
          arguments: AssignmentExpression[6,11] operator="="
            left: Identifier[6,7] name="x"
            right: Literal[10,11] value=1 raw="1"
      arguments[1]: AssignmentExpression[15,26] operator="="
        left: ArrayPattern[15,22]
          elements: AssignmentPattern[16,21]
            left: Identifier[16,17] name="y"
            right: Literal[20,21] value=2 raw="2"
        right: Identifier[25,26] name="z"
```

## prints {"mode":"beautify"}: code

```
f(g(h(x = 1)), ([y = 2] = z));
```

## prints {"mode":"minify"}: code

```
f(g(h(x=1)),([y=2]=z));
```

## prints {"mode":"copy"}: code

```
f(g(h(x = 1)), [y = 2] = z);
```
