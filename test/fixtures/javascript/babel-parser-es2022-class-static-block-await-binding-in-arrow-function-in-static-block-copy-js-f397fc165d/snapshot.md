## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] comment[7,34|9,34|7,9]// name[35,36] =[37,38] class[39,44] {[45,46] name[47,53] {[54,55] ([56,57] )[57,58] =>[59,61] name[62,67] }[68,69] }[70,71] ;[71,72] end=73
```

## parses: tree

```
Program[0,73] sourceType="script"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="C"
  body[1]: ExpressionStatement[35,72]
    expression: AssignmentExpression[35,71] operator="="
      left: Identifier[35,36] name="C"
      right: ClassExpression[39,71]
        body: ClassBody[45,71]
          body: StaticBlock[47,69]
            body: ExpressionStatement[56,67]
              expression: ArrowFunctionExpression[56,67] expression
                body: Identifier[62,67] name="await"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (3:27)
```
