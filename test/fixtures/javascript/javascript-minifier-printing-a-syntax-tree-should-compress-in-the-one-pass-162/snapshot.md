## tokenizes: tokens

```
name[0,1] ([1,2] function[2,10] ([10,11] )[11,12] {[12,13] name[14,15] ([15,16] typeof[16,22] name[23,24] )[24,25] ;[25,26] if[27,29] ([30,31] num[31,32] )[32,33] function[34,42] name[43,44] ([44,45] )[45,46] {[46,47] }[47,48] if[49,51] ([52,53] num[53,54] )[54,55] ;[56,57] else[58,62] function[63,71] name[72,73] ([73,74] )[74,75] {[75,76] }[76,77] name[78,79] ([79,80] name[80,81] ,[81,82] name[83,84] )[84,85] }[86,87] )[87,88] end=88
```

## parses: tree

```
Program[0,88] sourceType="script"
  body: ExpressionStatement[0,88]
    expression: CallExpression[0,88]
      callee: Identifier[0,1] name="g"
      arguments: FunctionExpression[2,87]
        body: BlockStatement[12,87]
          body[0]: ExpressionStatement[14,26]
            expression: CallExpression[14,25]
              callee: Identifier[14,15] name="g"
              arguments: UnaryExpression[16,24] prefix operator="typeof"
                argument: Identifier[23,24] name="f"
          body[1]: IfStatement[27,48]
            test: Literal[31,32] value=1 raw="1"
            consequent: FunctionDeclaration[34,48]
              id: Identifier[43,44] name="f"
              body: BlockStatement[46,48]
          body[2]: IfStatement[49,77]
            test: Literal[53,54] value=0 raw="0"
            consequent: EmptyStatement[56,57]
            alternate: FunctionDeclaration[63,77]
              id: Identifier[72,73] name="h"
              body: BlockStatement[75,77]
          body[3]: ExpressionStatement[78,85]
            expression: CallExpression[78,85]
              callee: Identifier[78,79] name="g"
              arguments[0]: Identifier[80,81] name="f"
              arguments[1]: Identifier[83,84] name="h"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:34)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
g(function(){g(typeof f);if(1)function f(){}if(1)function n(){}g(f,n)});
```
