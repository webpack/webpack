## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] ([32,33] function[33,41] name[42,51] ([51,52] )[52,53] {[54,55] }[56,57] ([57,58] )[58,59] )[59,60] }[61,62] end=62
```

## parses: tree

```
Program[0,62] sourceType="module"
  body: FunctionDeclaration[0,62]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,62]
      body[0]: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="'use strict'"
      body[1]: ExpressionStatement[32,60]
        expression: CallExpression[33,59]
          callee: FunctionExpression[33,57]
            id: Identifier[42,51] name="arguments"
            body: BlockStatement[54,57]
```

## parses: errors

```
warning[42,51]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding arguments in strict mode (1:42)
```
