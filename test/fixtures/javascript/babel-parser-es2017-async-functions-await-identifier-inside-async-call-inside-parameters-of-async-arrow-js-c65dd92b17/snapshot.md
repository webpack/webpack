## tokenizes: tokens

```
name[0,5] ([6,7] name[7,8] =[9,10] function[11,19] ([19,20] )[20,21] {[22,23] name[24,29] ([29,30] name[30,35] )[35,36] }[37,38] )[38,39] =>[40,42] {[43,44] }[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="script"
  body: ExpressionStatement[0,45]
    expression: ArrowFunctionExpression[0,45] async
      params: AssignmentPattern[7,38]
        left: Identifier[7,8] name="x"
        right: FunctionExpression[11,38]
          body: BlockStatement[22,38]
            body: ExpressionStatement[24,36]
              expression: CallExpression[24,36]
                callee: Identifier[24,29] name="async"
                arguments: Identifier[30,35] name="await"
      body: BlockStatement[43,45]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:30)
```
