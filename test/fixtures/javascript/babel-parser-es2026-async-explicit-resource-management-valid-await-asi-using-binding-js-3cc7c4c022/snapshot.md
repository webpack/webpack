## tokenizes: tokens

```
{[0,1] name[4,9] name[12,17] name[18,23] =[24,25] name[26,27] ([27,28] )[28,29] ;[29,30] }[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="script"
  body: BlockStatement[0,32]
    body[0]: ExpressionStatement[4,9]
      expression: Identifier[4,9] name="await"
    body[1]: VariableDeclaration[12,30] kind="using"
      declarations: VariableDeclarator[18,29]
        id: Identifier[18,23] name="using"
        init: CallExpression[26,29]
          callee: Identifier[26,27] name="h"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (3:8)
```
