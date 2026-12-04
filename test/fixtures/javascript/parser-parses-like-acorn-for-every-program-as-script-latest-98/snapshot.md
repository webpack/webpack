## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] name[7,10] name[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: VariableDeclaration[7,13] kind="let"
    declarations: VariableDeclarator[11,12]
      id: Identifier[11,12] name="a"
```

## parses: errors

```
warning[11,12]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'a' has already been declared (1:11)
```
