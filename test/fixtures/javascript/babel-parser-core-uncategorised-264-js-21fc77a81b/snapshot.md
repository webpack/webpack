## tokenizes: tokens

```
string[0,15|1,14]="use strict" ;[15,16] with[17,21] ([22,23] name[23,24] )[24,25] name[26,29] =[30,31] name[32,35] ;[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="script"
  body[0]: ExpressionStatement[0,16] directive="use\\x20strict"
    expression: Literal[0,15] value="use strict" raw="\"use\\x20strict\""
  body[1]: WithStatement[17,36]
    object: Identifier[23,24] name="x"
    body: ExpressionStatement[26,36]
      expression: AssignmentExpression[26,35] operator="="
        left: Identifier[26,29] name="foo"
        right: Identifier[32,35] name="bar"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:17)
```
