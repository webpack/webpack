## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] name[13,14] =[15,16] function[17,25] ([25,26] )[26,27] {[28,29] name[30,35] ([35,36] name[36,41] )[41,42] }[43,44] )[44,45] {[46,47] }[47,48] ;[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="script"
  body[0]: FunctionDeclaration[0,48] generator
    id: Identifier[10,11] name="g"
    params: AssignmentPattern[13,44]
      left: Identifier[13,14] name="x"
      right: FunctionExpression[17,44]
        body: BlockStatement[28,44]
          body: ExpressionStatement[30,42]
            expression: CallExpression[30,42]
              callee: Identifier[30,35] name="async"
              arguments: Identifier[36,41] name="yield"
    body: BlockStatement[46,48]
  body[1]: EmptyStatement[48,49]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:36)
```
