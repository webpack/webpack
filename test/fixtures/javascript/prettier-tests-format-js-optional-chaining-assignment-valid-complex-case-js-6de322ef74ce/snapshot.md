## tokenizes: tokens

```
name[0,3] ?.[3,5] ([5,6] )[6,7] [[7,8] name[8,9] ][9,10] =[11,12] num[12,13] ;[13,14] name[15,18] ?.[18,20] [[20,21] name[21,22] ][22,23] =[24,25] num[26,27] ;[27,28] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: ChainExpression[0,10]
        expression: MemberExpression[0,10] computed
          object: CallExpression[0,7] optional
            callee: Identifier[0,3] name="let"
          property: Identifier[8,9] name="a"
      right: Literal[12,13] value=1 raw="1"
  body[1]: ExpressionStatement[15,28]
    expression: AssignmentExpression[15,27] operator="="
      left: ChainExpression[15,23]
        expression: MemberExpression[15,23] computed optional
          object: Identifier[15,18] name="let"
          property: Identifier[21,22] name="a"
      right: Literal[26,27] value=1 raw="1"
```

## parses: errors

```
warning[0,3]:unexpected-reserved-word warning[0,3]:invalid-lhs-optional-chaining warning[15,18]:unexpected-reserved-word warning[15,18]:invalid-lhs-optional-chaining
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
