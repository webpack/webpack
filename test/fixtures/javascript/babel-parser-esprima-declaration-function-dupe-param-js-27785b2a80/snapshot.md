## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] }[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="a"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[14,15] name="x"
    body: BlockStatement[17,32]
      body: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="'use strict'"
```

## parses: errors

```
warning[14,15]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:14)
```
