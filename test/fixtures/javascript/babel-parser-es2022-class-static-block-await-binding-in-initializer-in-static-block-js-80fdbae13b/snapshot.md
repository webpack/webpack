## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] name[8,9] =[10,11] class[12,17] {[18,19] name[20,26] {[27,28] class[29,34] name[35,36] {[37,38] name[39,40] =[41,42] name[43,48] }[49,50] }[51,52] }[53,54] ;[54,55] end=56
```

## parses: tree

```
Program[0,56] sourceType="script"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="C"
  body[1]: ExpressionStatement[8,55]
    expression: AssignmentExpression[8,54] operator="="
      left: Identifier[8,9] name="C"
      right: ClassExpression[12,54]
        body: ClassBody[18,54]
          body: StaticBlock[20,52]
            body: ClassDeclaration[29,50]
              id: Identifier[35,36] name="D"
              body: ClassBody[37,50]
                body: PropertyDefinition[39,48]
                  key: Identifier[39,40] name="x"
                  value: Identifier[43,48] name="await"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (3:35)
```
