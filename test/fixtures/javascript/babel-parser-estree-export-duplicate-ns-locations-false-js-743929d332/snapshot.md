## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] export[7,13] {[14,15] name[16,17] name[18,20] name[21,22] }[23,24] ;[24,25] export[26,32] *[33,34] name[35,37] name[38,39] name[40,44] string[45,48|46,47]="y" ;[48,49] end=50
```

## parses: tree

```
Program[0,50] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
  body[1]: ExportNamedDeclaration[7,25]
    specifiers: ExportSpecifier[16,22]
      local: Identifier[16,17] name="x"
      exported: Identifier[21,22] name="z"
  body[2]: ExportAllDeclaration[26,49]
    exported: Identifier[38,39] name="z"
    source: Literal[45,48] value="y" raw="\"y\""
```

## parses: errors

```
warning[38,39]:duplicate-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'z' (3:12)
```
