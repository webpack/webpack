## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] string[19,31|20,30]="use strict" ;[31,32] var[33,36] name[37,47] ;[47,48] }[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: FunctionDeclaration[0,50]
    id: Identifier[9,14] name="hello"
    body: BlockStatement[17,50]
      body[0]: ExpressionStatement[19,32] directive="use strict"
        expression: Literal[19,31] value="use strict" raw="\"use strict\""
      body[1]: VariableDeclaration[33,48] kind="var"
        declarations: VariableDeclarator[37,47]
          id: Identifier[37,47] name="implements"
```

## parses: errors

```
warning[37,47]:unexpected-reserved-word warning[37,47]:strict-eval-arguments-binding
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'implements' is reserved (1:37)
```
