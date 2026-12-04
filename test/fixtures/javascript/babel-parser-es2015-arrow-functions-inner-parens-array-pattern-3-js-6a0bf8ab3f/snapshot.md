## tokenizes: tokens

```
([0,1] [[1,2] ([2,3] name[3,4] )[4,5] =[6,7] [[8,9] ][9,10] ][11,12] =[13,14] [[15,16] ][16,17] )[17,18] =>[19,21] {[22,23] }[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: ArrowFunctionExpression[0,24]
      params: AssignmentPattern[1,17]
        left: ArrayPattern[1,12]
          elements: AssignmentPattern[2,10]
            left: Identifier[3,4] name="a"
            right: ArrayExpression[8,10]
        right: ArrayExpression[15,17]
      body: BlockStatement[22,24]
```

## parses: errors

```
warning[2,3]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:2)
```
