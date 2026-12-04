## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] function[32,40] name[41,45] ([45,46] )[46,47] {[48,49] }[50,51] }[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: FunctionDeclaration[0,53]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,53]
      body[0]: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="'use strict'"
      body[1]: FunctionDeclaration[32,51]
        id: Identifier[41,45] name="eval"
        body: BlockStatement[48,51]
```

## parses: errors

```
warning[41,45]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:41)
```
