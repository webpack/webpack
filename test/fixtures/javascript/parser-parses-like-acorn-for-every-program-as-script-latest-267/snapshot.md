## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,24] ([24,25] )[25,26] {[27,28] name[29,34] :[34,35] num[36,37] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: FunctionDeclaration[14,39]
    id: Identifier[23,24] name="f"
    body: BlockStatement[27,39]
      body: LabeledStatement[29,37]
        label: Identifier[29,34] name="yield"
        body: ExpressionStatement[36,37]
          expression: Literal[36,37] value=1 raw="1"
```

## parses: errors

```
warning[29,34]:unexpected-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:29)
```
