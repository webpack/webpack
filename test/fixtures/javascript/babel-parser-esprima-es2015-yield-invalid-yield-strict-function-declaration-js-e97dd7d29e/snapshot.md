## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[16,17] string[18,30|19,29]="use strict" ;[30,31] }[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,14] name="yield"
    body: BlockStatement[16,33]
      body: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[9,14]:unexpected-reserved-word warning[9,14]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:9)
```
