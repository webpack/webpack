## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] name[8,13] ([14,15] name[15,22] =[23,24] {[25,26] }[26,27] )[27,28] =>[29,31] {[32,33] string[36,48|37,47]="use strict" ;[48,49] }[50,51] ;[51,52] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body: VariableDeclaration[0,52] kind="var"
    declarations: VariableDeclarator[4,51]
      id: Identifier[4,5] name="a"
      init: ArrowFunctionExpression[8,51] async
        params: AssignmentPattern[15,27]
          left: Identifier[15,22] name="options"
          right: ObjectExpression[25,27]
        body: BlockStatement[32,51]
          body: ExpressionStatement[36,49] directive="use strict"
            expression: Literal[36,48] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[8,13]:illegal-language-mode-directive
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Illegal 'use strict' directive in function with non-simple parameter list (1:8)
```
