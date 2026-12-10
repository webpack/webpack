## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] string[15,30|16,29]="use strict" ;[30,31] with[32,36] ([37,38] name[38,39] )[39,40] {[41,42] }[42,43] }[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="script"
  body: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,45]
      body[0]: ExpressionStatement[15,31] directive="use\\x20strict"
        expression: Literal[15,30] value="use strict" raw="'use\\x20strict'"
      body[1]: WithStatement[32,43]
        object: Identifier[38,39] name="a"
        body: BlockStatement[41,43]
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:32)
```
