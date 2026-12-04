## tokenizes: tokens

```
export[0,6] var[7,10] name[11,12] ;[12,13] export[14,20] var[21,24] name[25,26] ;[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body[0]: ExportNamedDeclaration[0,13]
    declaration: VariableDeclaration[7,13] kind="var"
      declarations: VariableDeclarator[11,12]
        id: Identifier[11,12] name="a"
  body[1]: ExportNamedDeclaration[14,27]
    declaration: VariableDeclaration[21,27] kind="var"
      declarations: VariableDeclarator[25,26]
        id: Identifier[25,26] name="a"
```

## parses: errors

```
warning[25,26]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'a' (1:25)
```
