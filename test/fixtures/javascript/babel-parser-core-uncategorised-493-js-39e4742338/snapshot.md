## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] ([32,33] {[33,34] name[35,38] name[39,40] ([40,41] name[41,45] )[45,46] {[47,48] }[49,50] }[51,52] )[52,53] ;[53,54] }[55,56] end=56
```

## parses: tree

```
Program[0,56] sourceType="module"
  body: FunctionDeclaration[0,56]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,56]
      body[0]: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="'use strict'"
      body[1]: ExpressionStatement[32,54]
        expression: ObjectExpression[33,52]
          properties: Property[35,50] kind="set"
            key: Identifier[39,40] name="s"
            value: FunctionExpression[40,50]
              params: Identifier[41,45] name="eval"
              body: BlockStatement[47,50]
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
