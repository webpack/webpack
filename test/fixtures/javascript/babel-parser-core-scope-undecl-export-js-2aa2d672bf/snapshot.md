## tokenizes: tokens

```
export[0,6] {[7,8] name[9,16] }[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExportNamedDeclaration[0,19]
    specifiers: ExportSpecifier[9,16]
      local: Identifier[9,16] name="encrypt"
      exported: Identifier[9,16] name="encrypt"
```

## parses: errors

```
warning[9,16]:module-export-undefined
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Export 'encrypt' is not defined (1:9)
```
