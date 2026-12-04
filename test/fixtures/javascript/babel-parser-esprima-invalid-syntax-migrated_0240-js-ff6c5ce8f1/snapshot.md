## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] string[19,31|20,30]="use strict" ;[31,32] }[33,34] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: FunctionDeclaration[0,34]
    id: Identifier[9,10] name="a"
    params[0]: Identifier[11,12] name="t"
    params[1]: Identifier[14,15] name="t"
    body: BlockStatement[17,34]
      body: ExpressionStatement[19,32] directive="use strict"
        expression: Literal[19,31] value="use strict" raw="\"use strict\""
```

## parses: errors

```
warning[14,15]:param-dupe
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Argument name clash (1:14)
```
