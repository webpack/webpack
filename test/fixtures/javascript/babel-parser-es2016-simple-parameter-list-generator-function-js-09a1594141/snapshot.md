## tokenizes: tokens

```
function[0,8] *[8,9] name[10,11] ([11,12] name[12,19] =[20,21] {[22,23] }[23,24] )[24,25] {[26,27] string[30,42|31,41]="use strict" ;[42,43] }[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: FunctionDeclaration[0,45] generator
    id: Identifier[10,11] name="a"
    params: AssignmentPattern[12,24]
      left: Identifier[12,19] name="options"
      right: ObjectExpression[22,24]
    body: BlockStatement[26,45]
      body: ExpressionStatement[30,43] directive="use strict"
        expression: Literal[30,42] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[0,8]:illegal-language-mode-directive
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Illegal 'use strict' directive in function with non-simple parameter list (1:0)
```
