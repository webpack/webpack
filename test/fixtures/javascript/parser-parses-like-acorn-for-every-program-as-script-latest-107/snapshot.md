## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] name[9,10] name[11,13] name[14,15] )[15,16] {[17,18] var[19,22] name[23,24] ;[24,25] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ForOfStatement[0,27]
    left: VariableDeclaration[5,10] kind="let"
      declarations: VariableDeclarator[9,10]
        id: Identifier[9,10] name="a"
    right: Identifier[14,15] name="b"
    body: BlockStatement[17,27]
      body: VariableDeclaration[19,25] kind="var"
        declarations: VariableDeclarator[23,24]
          id: Identifier[23,24] name="a"
```

## parses: errors

```
warning[23,24]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'a' has already been declared (1:23)
```
