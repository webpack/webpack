## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,18] )[18,19] {[20,21] string[22,34|23,33]="use strict" ;[34,35] }[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="a"
    params: Identifier[11,18] name="package"
    body: BlockStatement[20,37]
      body: ExpressionStatement[22,35] directive="use strict"
        expression: Literal[22,34] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[11,18]:unexpected-reserved-word warning[11,18]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'package' is reserved (1:11)
```
