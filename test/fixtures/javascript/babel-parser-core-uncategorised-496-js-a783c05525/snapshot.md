## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,24] )[24,25] {[26,27] string[27,39|28,38]="use strict" ;[39,40] }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: FunctionDeclaration[0,41]
    id: Identifier[9,14] name="hello"
    params: Identifier[15,24] name="arguments"
    body: BlockStatement[26,41]
      body: ExpressionStatement[27,40] directive="use strict"
        expression: Literal[27,39] value="use strict" raw="'use strict'"
```

## parses: errors

```
warning[15,24]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding arguments in strict mode (1:15)
```
