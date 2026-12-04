## tokenizes: tokens

```
name[0,5] ([6,7] [[7,8] ([8,9] name[9,10] .[10,11] name[11,12] )[12,13] =[14,15] [[16,17] ][17,18] ][18,19] =[20,21] [[22,23] ][23,24] )[24,25] =>[26,28] {[29,30] }[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,31]
    expression: ArrowFunctionExpression[0,31] async
      params: AssignmentPattern[7,24]
        left: ArrayPattern[7,19]
          elements: AssignmentPattern[8,18]
            left: MemberExpression[9,12]
              object: Identifier[9,10] name="a"
              property: Identifier[11,12] name="b"
            right: ArrayExpression[16,18]
        right: ArrayExpression[22,24]
      body: BlockStatement[29,31]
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
