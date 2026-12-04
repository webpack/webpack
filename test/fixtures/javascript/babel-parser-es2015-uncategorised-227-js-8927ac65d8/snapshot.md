## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] ([32,33] {[33,34] name[35,36] :[36,37] num[38,40] ,[40,41] name[42,43] ([43,44] name[44,48] )[48,49] {[50,51] }[52,53] }[54,55] )[55,56] ;[56,57] }[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: FunctionDeclaration[0,59]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,59]
      body[0]: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="'use strict'"
      body[1]: ExpressionStatement[32,57]
        expression: ObjectExpression[33,55]
          properties[0]: Property[35,40] kind="init"
            key: Identifier[35,36] name="i"
            value: Literal[38,40] value=10 raw="10"
          properties[1]: Property[42,53] method kind="init"
            key: Identifier[42,43] name="s"
            value: FunctionExpression[43,53]
              params: Identifier[44,48] name="eval"
              body: BlockStatement[50,53]
```

## parses: errors

```
warning[44,48]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:44)
```
