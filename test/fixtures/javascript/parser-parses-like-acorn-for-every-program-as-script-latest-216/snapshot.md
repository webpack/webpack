## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] =[13,14] num[15,16] )[16,17] {[18,19] string[20,32|21,31]="use strict" ;[32,33] }[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    params: AssignmentPattern[11,16]
      left: Identifier[11,12] name="a"
      right: Literal[15,16] value=1 raw="1"
    body: BlockStatement[18,35]
      body: ExpressionStatement[20,33] directive="use strict"
        expression: Literal[20,32] value="use strict" raw="'use strict'"
```

## parses: errors

```
warning[0,8]:illegal-language-mode-directive
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Illegal 'use strict' directive in function with non-simple parameter list (1:0)
```
