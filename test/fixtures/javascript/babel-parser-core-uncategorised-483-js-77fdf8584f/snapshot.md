## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] function[32,40] name[41,50] ([50,51] )[51,52] {[53,54] }[55,56] }[57,58] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: FunctionDeclaration[0,58]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,58]
      body[0]: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="'use strict'"
      body[1]: FunctionDeclaration[32,56]
        id: Identifier[41,50] name="arguments"
        body: BlockStatement[53,56]
```

## parses: errors

```
warning[41,50]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding arguments in strict mode (1:41)
```
