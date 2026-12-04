## tokenizes: tokens

```
name[0,5] ([6,7] [[7,8] [[9,10] ([10,11] name[11,12] )[12,13] ][13,14] =[15,16] [[17,18] ][18,19] ][20,21] =[22,23] [[24,25] ][25,26] )[26,27] =>[28,30] {[31,32] }[32,33] ;[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: ArrowFunctionExpression[0,33] async
      params: AssignmentPattern[7,26]
        left: ArrayPattern[7,21]
          elements: AssignmentPattern[9,19]
            left: ArrayPattern[9,14]
              elements: Identifier[11,12] name="a"
            right: ArrayExpression[17,19]
        right: ArrayExpression[24,26]
      body: BlockStatement[31,33]
```

## parses: errors

```
warning[10,11]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:10)
```
