## tokenizes: tokens

```
export[0,6] {[7,8] name[9,16] name[17,19] default[20,27] }[28,29] ;[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExportNamedDeclaration[0,30]
    specifiers: ExportSpecifier[9,27]
      local: Identifier[9,16] name="encrypt"
      exported: Identifier[20,27] name="default"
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
