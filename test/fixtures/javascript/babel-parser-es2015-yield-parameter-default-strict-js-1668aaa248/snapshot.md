## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,25] ([25,26] name[26,27] =[28,29] name[30,35] )[35,36] {[37,38] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,39]
    id: Identifier[23,25] name="fn"
    params: AssignmentPattern[26,35]
      left: Identifier[26,27] name="x"
      right: Identifier[30,35] name="yield"
    body: BlockStatement[37,39]
```

## parses: errors

```
warning[30,35]:unexpected-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (2:16)
```
