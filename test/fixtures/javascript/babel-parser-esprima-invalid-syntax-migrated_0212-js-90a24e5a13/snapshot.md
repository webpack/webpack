## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,19] )[19,20] {[21,22] string[22,34|23,33]="use strict" ;[34,35] }[35,36] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: FunctionDeclaration[0,36]
    id: Identifier[9,14] name="hello"
    params: Identifier[15,19] name="eval"
    body: BlockStatement[21,36]
      body: ExpressionStatement[22,35] directive="use strict"
        expression: Literal[22,34] value="use strict" raw="'use strict'"
```

## parses: errors

```
warning[15,19]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:15)
```
