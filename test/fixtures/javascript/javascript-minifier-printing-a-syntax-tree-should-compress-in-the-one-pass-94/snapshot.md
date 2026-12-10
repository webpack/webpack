## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] const[14,19] name[20,21] =[22,23] void[24,28] num[29,30] ,[30,31] name[32,33] =[34,35] delete[36,42] name[43,44] ;[44,45] name[46,47] ([47,48] name[48,49] ,[49,50] name[51,52] )[52,53] }[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="script"
  body: FunctionDeclaration[0,55]
    id: Identifier[9,10] name="f"
    body: BlockStatement[12,55]
      body[0]: VariableDeclaration[14,45] kind="const"
        declarations[0]: VariableDeclarator[20,30]
          id: Identifier[20,21] name="k"
          init: UnaryExpression[24,30] prefix operator="void"
            argument: Literal[29,30] value=1 raw="1"
        declarations[1]: VariableDeclarator[32,44]
          id: Identifier[32,33] name="m"
          init: UnaryExpression[36,44] prefix operator="delete"
            argument: Identifier[43,44] name="x"
      body[1]: ExpressionStatement[46,53]
        expression: CallExpression[46,53]
          callee: Identifier[46,47] name="g"
          arguments[0]: Identifier[48,49] name="k"
          arguments[1]: Identifier[51,52] name="m"
```

## prints {"mode":"beautify"}: code

```
throws: Deleting local variable in strict mode (1:36)
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(){g(void 1,delete x)}
```
