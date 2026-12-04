## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[19,31|20,30]="use strict" ;[31,32] var[33,36] name[37,46] ;[46,47] }[48,49] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: FunctionDeclaration[0,49]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,49]
      body[0]: ExpressionStatement[19,32] directive="use strict"
        expression: Literal[19,31] value="use strict" raw="\"use strict\""
      body[1]: VariableDeclaration[33,47] kind="var"
        declarations: VariableDeclarator[37,46]
          id: Identifier[37,46] name="interface"
```

## parses: errors

```
warning[37,46]:unexpected-reserved-word warning[37,46]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:37)
```
