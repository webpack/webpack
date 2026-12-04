## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] {[11,12] name[13,20] ,[20,21] name[22,29] }[30,31] )[31,32] {[33,34] string[37,49|38,48]="use strict" ;[49,50] }[51,52] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: FunctionDeclaration[0,52]
    id: Identifier[9,10] name="a"
    params: ObjectPattern[11,31]
      properties[0]: Property[13,20] shorthand kind="init"
        key: Identifier[13,20] name="option1"
        value: Identifier[13,20] name="option1"
      properties[1]: Property[22,29] shorthand kind="init"
        key: Identifier[22,29] name="option2"
        value: Identifier[22,29] name="option2"
    body: BlockStatement[33,52]
      body: ExpressionStatement[37,50] directive="use strict"
        expression: Literal[37,49] value="use strict" raw="\"use strict\""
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
