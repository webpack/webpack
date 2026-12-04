## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[15,18] name[19,20] ;[20,21] function[22,30] name[31,32] ([32,33] )[33,34] {[35,36] }[36,37] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,39]
      body[0]: VariableDeclaration[15,21] kind="let"
        declarations: VariableDeclarator[19,20]
          id: Identifier[19,20] name="g"
      body[1]: FunctionDeclaration[22,37]
        id: Identifier[31,32] name="g"
        body: BlockStatement[35,37]
```

## parses: errors

```
warning[31,32]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'g' has already been declared (1:31)
```
