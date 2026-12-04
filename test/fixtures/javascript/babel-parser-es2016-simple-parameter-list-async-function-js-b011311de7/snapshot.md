## tokenizes: tokens

```
name[0,5] function[6,14] name[15,16] ([16,17] name[17,24] =[25,26] {[27,28] }[28,29] )[29,30] {[31,32] string[35,47|36,46]="use strict" ;[47,48] }[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: FunctionDeclaration[0,50] async
    id: Identifier[15,16] name="a"
    params: AssignmentPattern[17,29]
      left: Identifier[17,24] name="options"
      right: ObjectExpression[27,29]
    body: BlockStatement[31,50]
      body: ExpressionStatement[35,48] directive="use strict"
        expression: Literal[35,47] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[0,5]:illegal-language-mode-directive
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Illegal 'use strict' directive in function with non-simple parameter list (1:0)
```
