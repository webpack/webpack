## tokenizes: tokens

```
export[0,6] {[7,8] name[9,15] }[16,17] ;[17,18] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExportNamedDeclaration[0,18]
    specifiers: ExportSpecifier[9,15]
      local: Identifier[9,15] name="Object"
      exported: Identifier[9,15] name="Object"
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
