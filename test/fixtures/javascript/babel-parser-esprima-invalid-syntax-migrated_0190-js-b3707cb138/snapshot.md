## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] name[32,41] =[42,43] num[44,46] ;[46,47] }[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,49]
      body[0]: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="'use strict'"
      body[1]: ExpressionStatement[32,47]
        expression: AssignmentExpression[32,46] operator="="
          left: Identifier[32,41] name="arguments"
          right: Literal[44,46] value=10 raw="10"
```

## parses: errors

```
warning[32,41]:strict-eval-arguments
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to arguments in strict mode (1:32)
```
