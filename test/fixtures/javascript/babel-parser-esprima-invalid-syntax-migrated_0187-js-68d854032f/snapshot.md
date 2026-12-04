## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[18,30|19,29]="use strict" ;[30,31] try[32,35] {[36,37] }[38,39] catch[40,45] ([46,47] name[47,51] )[51,52] {[53,54] }[55,56] }[57,58] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body: FunctionDeclaration[0,58]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,58]
      body[0]: ExpressionStatement[18,31] directive="use strict"
        expression: Literal[18,30] value="use strict" raw="'use strict'"
      body[1]: TryStatement[32,56]
        block: BlockStatement[36,39]
        handler: CatchClause[40,56]
          param: Identifier[47,51] name="eval"
          body: BlockStatement[53,56]
```

## parses: errors

```
warning[47,51]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Binding eval in strict mode (1:47)
```
