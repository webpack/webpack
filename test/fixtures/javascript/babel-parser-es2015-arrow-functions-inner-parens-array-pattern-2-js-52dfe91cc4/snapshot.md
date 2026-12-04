## tokenizes: tokens

```
([0,1] [[1,2] [[3,4] ([4,5] name[5,6] )[6,7] ][7,8] =[9,10] [[11,12] ][12,13] ][14,15] =[16,17] [[18,19] ][19,20] )[20,21] =>[22,24] {[25,26] }[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: ArrowFunctionExpression[0,27]
      params: AssignmentPattern[1,20]
        left: ArrayPattern[1,15]
          elements: AssignmentPattern[3,13]
            left: ArrayPattern[3,8]
              elements: Identifier[5,6] name="a"
            right: ArrayExpression[11,13]
        right: ArrayExpression[18,20]
      body: BlockStatement[25,27]
```

## parses: errors

```
warning[4,5]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:4)
```
