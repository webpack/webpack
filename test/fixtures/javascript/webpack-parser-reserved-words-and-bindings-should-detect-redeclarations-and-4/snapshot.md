## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExportNamedDeclaration[0,13]
    specifiers: ExportSpecifier[9,10]
      local: Identifier[9,10] name="x"
      exported: Identifier[9,10] name="x"
```

## parses: errors

```
warning[9,10]:module-export-undefined
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Export 'x' is not defined (1:9)
```
