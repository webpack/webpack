## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,18] =[19,20] {[21,22] }[22,23] )[23,24] {[25,26] string[29,41|30,40]="use strict" ;[41,42] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: FunctionDeclaration[0,44]
    id: Identifier[9,10] name="a"
    params: AssignmentPattern[11,23]
      left: Identifier[11,18] name="options"
      right: ObjectExpression[21,23]
    body: BlockStatement[25,44]
      body: ExpressionStatement[29,42] directive="use strict"
        expression: Literal[29,41] value="use strict" raw="\"use strict\""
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
