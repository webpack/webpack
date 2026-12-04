## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[14,20] {[21,22] var[29,32] name[33,34] ;[34,35] function[42,50] name[51,52] ([52,53] )[53,54] {[55,56] }[56,57] }[62,63] }[64,65] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body: ClassDeclaration[0,65]
    id: Identifier[6,7] name="X"
    body: ClassBody[8,65]
      body: StaticBlock[14,63]
        body[0]: VariableDeclaration[29,35] kind="var"
          declarations: VariableDeclarator[33,34]
            id: Identifier[33,34] name="x"
        body[1]: FunctionDeclaration[42,57]
          id: Identifier[51,52] name="x"
          body: BlockStatement[55,57]
```

## parses: errors

```
warning[51,52]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'x' has already been declared (4:15)
```
