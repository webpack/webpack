## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] {[14,15] function[16,24] name[25,26] ([26,27] )[27,28] {[29,30] }[30,31] function[32,40] name[41,42] ([42,43] )[43,44] {[45,46] }[46,47] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="'use strict'"
  body[1]: BlockStatement[14,49]
    body[0]: FunctionDeclaration[16,31]
      id: Identifier[25,26] name="f"
      body: BlockStatement[29,31]
    body[1]: FunctionDeclaration[32,47]
      id: Identifier[41,42] name="f"
      body: BlockStatement[45,47]
```

## parses: errors

```
warning[41,42]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'f' has already been declared (1:41)
```
