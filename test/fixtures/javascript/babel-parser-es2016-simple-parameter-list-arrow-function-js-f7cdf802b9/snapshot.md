## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] ([8,9] name[9,16] =[17,18] {[19,20] }[20,21] )[21,22] =>[23,25] {[26,27] string[30,42|31,41]="use strict" ;[42,43] }[44,45] ;[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: VariableDeclaration[0,46] kind="var"
    declarations: VariableDeclarator[4,45]
      id: Identifier[4,5] name="a"
      init: ArrowFunctionExpression[8,45]
        params: AssignmentPattern[9,21]
          left: Identifier[9,16] name="options"
          right: ObjectExpression[19,21]
        body: BlockStatement[26,45]
          body: ExpressionStatement[30,43] directive="use strict"
            expression: Literal[30,42] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[8,9]:illegal-language-mode-directive
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Illegal 'use strict' directive in function with non-simple parameter list (1:8)
```
