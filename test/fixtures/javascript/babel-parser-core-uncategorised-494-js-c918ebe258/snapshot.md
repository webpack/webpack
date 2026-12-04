## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] ([32,33] {[33,34] name[35,36] :[36,37] function[38,46] name[47,48] ([48,49] name[49,53] )[53,54] {[55,56] }[57,58] }[59,60] )[60,61] ;[61,62] }[63,64] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body: FunctionDeclaration[0,64]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,64]
      body[0]: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="'use strict'"
      body[1]: ExpressionStatement[32,62]
        expression: ObjectExpression[33,60]
          properties: Property[35,58] kind="init"
            key: Identifier[35,36] name="s"
            value: FunctionExpression[38,58]
              id: Identifier[47,48] name="s"
              params: Identifier[49,53] name="eval"
              body: BlockStatement[55,58]
```

## parses: errors

```
warning[49,53]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:49)
```
