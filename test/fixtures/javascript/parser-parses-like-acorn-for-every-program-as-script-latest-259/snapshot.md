## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] }[29,30] name[31,34] name[35,36] ;[36,37] }[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,39]
      body[0]: FunctionDeclaration[15,30]
        id: Identifier[24,25] name="g"
        body: BlockStatement[28,30]
      body[1]: VariableDeclaration[31,37] kind="let"
        declarations: VariableDeclarator[35,36]
          id: Identifier[35,36] name="g"
```

## parses: errors

```
warning[35,36]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'g' has already been declared (1:35)
```
