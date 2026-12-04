## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] try[32,35] {[36,37] }[38,39] catch[40,45] ([46,47] name[47,56] )[56,57] {[58,59] }[60,61] }[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body: FunctionDeclaration[0,63]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,63]
      body[0]: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="'use strict'"
      body[1]: TryStatement[32,61]
        block: BlockStatement[36,39]
        handler: CatchClause[40,61]
          param: Identifier[47,56] name="arguments"
          body: BlockStatement[58,61]
```

## parses: errors

```
warning[47,56]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding arguments in strict mode (1:47)
```
