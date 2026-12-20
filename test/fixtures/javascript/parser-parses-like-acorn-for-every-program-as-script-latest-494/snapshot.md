## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,20] name[21,26] =[27,28] num[29,30] ;[30,31] }[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="script"
  body: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,33]
      body: VariableDeclaration[15,31] kind="using"
        declarations: VariableDeclarator[21,30]
          id: Identifier[21,26] name="await"
          init: Literal[29,30] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:21)
```
