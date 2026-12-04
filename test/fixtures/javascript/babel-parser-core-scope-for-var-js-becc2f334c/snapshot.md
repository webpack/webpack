## tokenizes: tokens

```
for[0,3] ([4,5] name[5,8] name[9,10] =[11,12] num[13,14] ;[14,15] ;[15,16] )[16,17] {[18,19] var[24,27] name[28,29] ;[29,30] }[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ForStatement[0,32]
    init: VariableDeclaration[5,14] kind="let"
      declarations: VariableDeclarator[9,14]
        id: Identifier[9,10] name="i"
        init: Literal[13,14] value=0 raw="0"
    body: BlockStatement[18,32]
      body: VariableDeclaration[24,30] kind="var"
        declarations: VariableDeclarator[28,29]
          id: Identifier[28,29] name="i"
```

## parses: errors

```
warning[28,29]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'i' has already been declared (2:8)
```
