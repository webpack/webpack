## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,24] ([24,25] )[25,26] {[27,28] string[29,41|30,40]="use strict" ;[41,42] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,44]
    id: Identifier[23,24] name="f"
    body: BlockStatement[27,44]
      body: ExpressionStatement[29,42] directive="use strict"
        expression: Literal[29,41] value="use strict" raw="\"use strict\""
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
"use strict";function f(){"use strict"}
```

## parses {"entry":"parseProgram","options":{"ecmaVersion":3},"fields":["childCount"]}: tree

```
Program[0,45] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,44]
    id: Identifier[23,24] name="f"
    body: BlockStatement[27,44]
      body: ExpressionStatement[29,42]
        expression: Literal[29,41] value="use strict" raw="\"use strict\""
```

## parses {"entry":"parseProgram","options":{"ecmaVersion":3},"fields":["childCount"]}: fields

```
Program[0,45] childCount=2
  ExpressionStatement[0,13] childCount=1
    Literal[0,12] childCount=0
  FunctionDeclaration[14,44] childCount=2
    Identifier[23,24] childCount=0
    BlockStatement[27,44] childCount=1
      ExpressionStatement[29,42] childCount=1
        Literal[29,41] childCount=0
```

## parses {"options":{"ecmaVersion":3}}: estree

```
Program[0,45](body=[ExpressionStatement[0,13](expression=Literal[0,12](value="use strict" raw="\"use strict\"")),FunctionDeclaration[14,44](id=Identifier[23,24](name="f") params=[] body=BlockStatement[27,44](body=[ExpressionStatement[29,42](expression=Literal[29,41](value="use strict" raw="\"use strict\""))]) expression=false)] sourceType="script")
```
