## tokenizes: tokens

```
function[0,8] name[9,18] ([18,19] name[19,20] )[20,21] {[22,23] string[24,36|25,35]="use strict" ;[36,37] }[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,18] name="arguments"
    params: Identifier[19,20] name="a"
    body: BlockStatement[22,39]
      body: ExpressionStatement[24,37] directive="use strict"
        expression: Literal[24,36] value="use strict" raw="\"use strict\""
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
