## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[19,31|20,30]="use strict" ;[31,32] function[33,41] name[42,47] ([47,48] name[48,57] )[57,58] {[59,60] }[60,61] }[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: FunctionDeclaration[0,63]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,63]
      body[0]: ExpressionStatement[19,32] directive="use strict"
        expression: Literal[19,31] value="use strict" raw="'use strict'"
      body[1]: FunctionDeclaration[33,61]
        id: Identifier[42,47] name="inner"
        params: Identifier[48,57] name="arguments"
        body: BlockStatement[59,61]
```

## parses: errors

```
warning[48,57]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding arguments in strict mode (1:48)
```
