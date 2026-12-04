## tokenizes: tokens

```
name[0,1] ?[2,3] ([4,5] [[5,6] ([6,7] name[7,8] )[8,9] ][9,10] =[11,12] [[13,14] ][14,15] )[15,16] =>[17,19] name[20,21] :[22,23] name[24,25] ;[25,26] name[27,28] ?[29,30] name[31,32] ?[33,34] name[35,36] :[37,38] ([39,40] [[40,41] ([41,42] name[42,43] )[43,44] ][44,45] =[46,47] [[48,49] ][49,50] )[50,51] =>[52,54] name[55,56] :[57,58] name[59,60] ;[60,61] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body[0]: ExpressionStatement[0,26]
    expression: ConditionalExpression[0,25]
      test: Identifier[0,1] name="a"
      consequent: ArrowFunctionExpression[4,21] expression
        params: AssignmentPattern[5,15]
          left: ArrayPattern[5,10]
            elements: Identifier[7,8] name="b"
          right: ArrayExpression[13,15]
        body: Identifier[20,21] name="c"
      alternate: Identifier[24,25] name="d"
  body[1]: ExpressionStatement[27,61]
    expression: ConditionalExpression[27,60]
      test: Identifier[27,28] name="x"
      consequent: ConditionalExpression[31,56]
        test: Identifier[31,32] name="a"
        consequent: Identifier[35,36] name="b"
        alternate: ArrowFunctionExpression[39,56] expression
          params: AssignmentPattern[40,50]
            left: ArrayPattern[40,45]
              elements: Identifier[42,43] name="c"
            right: ArrayExpression[48,50]
          body: Identifier[55,56] name="d"
      alternate: Identifier[59,60] name="e"
```

## parses: errors

```
warning[6,7]:invalid-parenthesized-assignment warning[41,42]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:6)
```
