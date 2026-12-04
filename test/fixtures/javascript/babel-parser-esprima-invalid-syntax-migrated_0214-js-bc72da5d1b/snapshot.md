## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[19,31|20,30]="use strict" ;[31,32] function[33,41] name[42,47] ([47,48] name[48,52] )[52,53] {[54,55] }[55,56] }[57,58] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: FunctionDeclaration[0,58]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,58]
      body[0]: ExpressionStatement[19,32] directive="use strict"
        expression: Literal[19,31] value="use strict" raw="'use strict'"
      body[1]: FunctionDeclaration[33,56]
        id: Identifier[42,47] name="inner"
        params: Identifier[48,52] name="eval"
        body: BlockStatement[54,56]
```

## parses: errors

```
warning[48,52]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:48)
```
