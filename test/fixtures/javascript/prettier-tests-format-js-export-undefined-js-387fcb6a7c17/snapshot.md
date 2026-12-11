## tokenizes: tokens

```
export[0,6] {[7,8] name[9,24] }[25,26] ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExportNamedDeclaration[0,27]
    specifiers: ExportSpecifier[9,24]
      local: Identifier[9,24] name="undefinedExport"
      exported: Identifier[9,24] name="undefinedExport"
```

## parses: errors

```
warning[9,24]:module-export-undefined
```

## prints {"mode":"beautify"}: code

```
throws: Export 'undefinedExport' is not defined (1:9)
```
