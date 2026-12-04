## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] name[32,41] ++/--[41,43] ;[43,44] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,46]
      body[0]: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="'use strict'"
      body[1]: ExpressionStatement[32,44]
        expression: UpdateExpression[32,43] operator="++"
          argument: Identifier[32,41] name="arguments"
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
