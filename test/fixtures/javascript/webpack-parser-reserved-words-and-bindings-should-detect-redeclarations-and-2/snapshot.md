## tokenizes: tokens

```
{[0,1] name[2,5] name[6,7] ;[7,8] name[9,12] name[13,14] ;[14,15] }[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: BlockStatement[0,17]
    body[0]: VariableDeclaration[2,8] kind="let"
      declarations: VariableDeclarator[6,7]
        id: Identifier[6,7] name="a"
    body[1]: VariableDeclaration[9,15] kind="let"
      declarations: VariableDeclarator[13,14]
        id: Identifier[13,14] name="a"
```

## parses: errors

```
warning[13,14]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'a' has already been declared (1:13)
```
