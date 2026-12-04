## tokenizes: tokens

```
export[0,6] {[7,8] name[9,15] name[16,18] name[19,22] }[23,24] ;[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ExportNamedDeclaration[0,25]
    specifiers: ExportSpecifier[9,22]
      local: Identifier[9,15] name="Object"
      exported: Identifier[19,22] name="Obj"
```

## parses: errors

```
warning[9,15]:module-export-undefined
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Export 'Object' is not defined (1:9)
```
