## tokenizes: tokens

```
export[0,6] {[7,8] name[9,22] }[23,24] ;[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExportNamedDeclaration[0,25]
    specifiers: ExportSpecifier[9,22]
      local: Identifier[9,22] name="undefinedName"
      exported: Identifier[9,22] name="undefinedName"
```

## parses: errors

```
warning[9,22]:module-export-undefined
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Export 'undefinedName' is not defined (1:9)
```
