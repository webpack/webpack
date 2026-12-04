## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] )[19,20] {[21,22] string[22,34|23,33]="use strict" ;[34,35] }[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,37]
    id: Identifier[9,18] name="arguments"
    body: BlockStatement[21,37]
      body: ExpressionStatement[22,35] directive="use strict"
        expression: Literal[22,34] value="use strict" raw="'use strict'"
```

## parses: errors

```
warning[9,18]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding arguments in strict mode (1:9)
```
