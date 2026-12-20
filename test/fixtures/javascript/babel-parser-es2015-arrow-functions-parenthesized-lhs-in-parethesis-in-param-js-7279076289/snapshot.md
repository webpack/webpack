## tokenizes: tokens

```
([0,1] name[1,2] =[3,4] ([5,6] [[6,7] ([7,8] name[8,9] )[9,10] =[11,12] [[13,14] ][14,15] ][15,16] =[17,18] [[19,20] ][20,21] )[21,22] )[22,23] =>[24,26] {[27,28] }[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: ArrowFunctionExpression[0,29]
      params: AssignmentPattern[1,22]
        left: Identifier[1,2] name="x"
        right: AssignmentExpression[6,21] operator="="
          left: ArrayPattern[6,16]
            elements: AssignmentPattern[7,15]
              left: Identifier[8,9] name="f"
              right: ArrayExpression[13,15]
          right: ArrayExpression[19,21]
      body: BlockStatement[27,29]
```

## prints {"mode":"beautify"}: code

```
(x = ([f = []] = [])) => {};
```

## prints {"mode":"minify"}: code

```
(x=([f=[]]=[]))=>{};
```

## prints {"mode":"copy"}: code

```
(x = ([(f) = []] = [])) => {};

```
