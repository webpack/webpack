## tokenizes: tokens

```
function[0,8] *[8,9] name[10,12] ([12,13] )[13,14] {[15,16] ([19,20] )[20,21] =>[22,24] ([25,26] name[26,27] =[28,29] name[30,35] )[35,36] =>[37,39] {[40,41] }[41,42] ;[42,43] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="script"
  body: FunctionDeclaration[0,45] generator
    id: Identifier[10,12] name="fn"
    body: BlockStatement[15,45]
      body: ExpressionStatement[19,43]
        expression: ArrowFunctionExpression[19,42] expression
          body: ArrowFunctionExpression[25,42]
            params: AssignmentPattern[26,35]
              left: Identifier[26,27] name="x"
              right: Identifier[30,35] name="yield"
            body: BlockStatement[40,42]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (2:13)
```
