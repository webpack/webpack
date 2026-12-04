## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,18] =[19,20] num[21,22] ;[22,23] name[24,33] =[34,35] num[36,37] ;[37,38] var[39,42] name[43,47] ;[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[14,23]
    expression: AssignmentExpression[14,22] operator="="
      left: Identifier[14,18] name="eval"
      right: Literal[21,22] value=1 raw="1"
  body[2]: ExpressionStatement[24,38]
    expression: AssignmentExpression[24,37] operator="="
      left: Identifier[24,33] name="arguments"
      right: Literal[36,37] value=2 raw="2"
  body[3]: VariableDeclaration[39,48] kind="var"
    declarations: VariableDeclarator[43,47]
      id: Identifier[43,47] name="eval"
```

## parses: errors

```
warning[14,18]:strict-eval-arguments warning[24,33]:strict-eval-arguments warning[43,47]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to eval in strict mode (1:14)
```
