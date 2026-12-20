## tokenizes: tokens

```
function[0,8] *[9,10] name[10,11] ([11,12] )[12,13] {[14,15] var[16,19] name[20,21] =[22,23] function[24,32] ([32,33] name[33,38] )[38,39] {[40,41] }[41,42] }[43,44] end=45
```

## parses: tree

```
Program[0,45] sourceType="script"
  body: FunctionDeclaration[0,44] generator
    id: Identifier[10,11] name="g"
    body: BlockStatement[14,44]
      body: VariableDeclaration[16,42] kind="var"
        declarations: VariableDeclarator[20,42]
          id: Identifier[20,21] name="z"
          init: FunctionExpression[24,42]
            params: Identifier[33,38] name="yield"
            body: BlockStatement[40,42]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:33)
```
