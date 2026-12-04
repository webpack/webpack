## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] name[32,36] =[37,38] num[39,41] ;[41,42] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,44]
      body[0]: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="'use strict'"
      body[1]: ExpressionStatement[32,42]
        expression: AssignmentExpression[32,41] operator="="
          left: Identifier[32,36] name="eval"
          right: Literal[39,41] value=10 raw="10"
```

## parses: errors

```
warning[32,36]:strict-eval-arguments
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to eval in strict mode (1:32)
```
