## tokenizes: tokens

```
export[0,6] {[7,8] name[9,12] }[13,14] ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExportNamedDeclaration[0,15]
    specifiers: ExportSpecifier[9,12]
      local: Identifier[9,12] name="foo"
      exported: Identifier[9,12] name="foo"
```

## parses: errors

```
warning[9,12]:module-export-undefined
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Export 'foo' is not defined (1:9)
```
