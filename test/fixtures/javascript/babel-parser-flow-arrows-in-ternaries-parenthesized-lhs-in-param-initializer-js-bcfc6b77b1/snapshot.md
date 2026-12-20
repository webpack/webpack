## tokenizes: tokens

```
name[0,1] ?[2,3] ([4,5] name[5,6] =[7,8] ([9,10] name[10,11] )[11,12] =[13,14] [[15,16] ][16,17] )[17,18] =>[19,21] name[22,23] :[24,25] name[26,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: ConditionalExpression[0,27]
      test: Identifier[0,1] name="a"
      consequent: ArrowFunctionExpression[4,23] expression
        params: AssignmentPattern[5,17]
          left: Identifier[5,6] name="x"
          right: AssignmentExpression[9,17] operator="="
            left: Identifier[10,11] name="b"
            right: ArrayExpression[15,17]
        body: Identifier[22,23] name="c"
      alternate: Identifier[26,27] name="d"
```

## prints {"mode":"beautify"}: code

```
a ? (x = (b = [])) => c : d;
```

## prints {"mode":"minify"}: code

```
a?(x=(b=[]))=>c:d;
```

## prints {"mode":"copy"}: code

```
a ? (x = (b) = []) => c : d;

```
