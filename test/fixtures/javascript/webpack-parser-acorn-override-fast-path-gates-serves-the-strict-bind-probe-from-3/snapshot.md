## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] name[14,18] =[19,20] num[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExpressionStatement[14,23]
    expression: AssignmentExpression[14,22] operator="="
      left: Identifier[14,18] name="eval"
      right: Literal[21,22] value=1 raw="1"
```

## parses: errors

```
warning[14,18]:strict-eval-arguments
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to eval in strict mode (1:14)
```
