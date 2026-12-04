## tokenizes: tokens

```
name[0,5] ([6,7] [[7,8] ([8,9] name[9,10] )[10,11] =[12,13] [[14,15] ][15,16] ][16,17] =[18,19] [[20,21] ][21,22] )[22,23] =>[24,26] {[27,28] }[28,29] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,29]
    expression: ArrowFunctionExpression[0,29] async
      params: AssignmentPattern[7,22]
        left: ArrayPattern[7,17]
          elements: AssignmentPattern[8,16]
            left: Identifier[9,10] name="a"
            right: ArrayExpression[14,16]
        right: ArrayExpression[20,22]
      body: BlockStatement[27,29]
```

## parses: errors

```
warning[8,9]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:8)
```
