## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] [[14,15] ...[15,18] name[18,22] ][22,23] =[24,25] name[26,29] end=29
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: ExpressionStatement[14,29]
    expression: AssignmentExpression[14,29] operator="="
      left: ArrayPattern[14,23]
        elements: RestElement[15,22]
          argument: Identifier[18,22] name="eval"
      right: Identifier[26,29] name="arr"
```

## parses: errors

```
warning[18,22]:strict-eval-arguments
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to eval in strict mode (1:18)
```
