## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] ...[11,14] name[14,21] )[21,22] {[23,24] string[27,39|28,38]="use strict" ;[39,40] }[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: FunctionDeclaration[0,42]
    id: Identifier[9,10] name="a"
    params: RestElement[11,21]
      argument: Identifier[14,21] name="options"
    body: BlockStatement[23,42]
      body: ExpressionStatement[27,40] directive="use strict"
        expression: Literal[27,39] value="use strict" raw="\"use strict\""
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
