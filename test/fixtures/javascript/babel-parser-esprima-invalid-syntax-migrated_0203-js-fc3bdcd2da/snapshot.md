## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] ([32,33] function[33,41] name[42,46] ([46,47] )[47,48] {[49,50] }[51,52] ([52,53] )[53,54] )[54,55] }[56,57] end=58
```

## parses: tree

```
Program[0,58] sourceType="module"
  body: FunctionDeclaration[0,57]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,57]
      body[0]: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="'use strict'"
      body[1]: ExpressionStatement[32,55]
        expression: CallExpression[33,54]
          callee: FunctionExpression[33,52]
            id: Identifier[42,46] name="eval"
            body: BlockStatement[49,52]
```

## parses: errors

```
warning[42,46]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:42)
```
