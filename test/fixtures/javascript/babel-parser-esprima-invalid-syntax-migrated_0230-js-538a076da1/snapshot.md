## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[19,31|20,30]="use strict" ;[31,32] var[33,36] name[37,43] ;[43,44] }[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body: FunctionDeclaration[0,46]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,46]
      body[0]: ExpressionStatement[19,32] directive="use strict"
        expression: Literal[19,31] value="use strict" raw="\"use strict\""
      body[1]: VariableDeclaration[33,44] kind="var"
        declarations: VariableDeclarator[37,43]
          id: Identifier[37,43] name="static"
```

## parses: errors

```
warning[37,43]:unexpected-reserved-word warning[37,43]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'static' is reserved (1:37)
```
