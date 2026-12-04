## tokenizes: tokens

```
export[0,6] default[7,14] num[15,16] ;[16,17] export[18,24] *[25,26] name[27,29] default[30,37] name[38,42] string[43,46|44,45]="y" ;[46,47] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,17]
    declaration: Literal[15,16] value=1 raw="1"
  body[1]: ExportAllDeclaration[18,47]
    exported: Identifier[30,37] name="default"
    source: Literal[43,46] value="y" raw="\"y\""
```

## parses: errors

```
warning[30,37]:duplicate-default-export
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'default' (2:12)
```
