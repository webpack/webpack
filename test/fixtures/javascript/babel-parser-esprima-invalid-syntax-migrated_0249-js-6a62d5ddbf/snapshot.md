## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] function[14,22] name[23,24] ([24,25] name[25,34] ,[34,35] name[36,45] )[45,46] {[47,48] }[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: FunctionDeclaration[14,50]
    id: Identifier[23,24] name="t"
    params[0]: Identifier[25,34] name="__proto__"
    params[1]: Identifier[36,45] name="__proto__"
    body: BlockStatement[47,50]
```

## parses: errors

```
warning[36,45]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:36)
```
