## tokenizes: tokens

```
export[0,6] {[7,8] name[9,12] }[13,14] ;[14,15] export[16,22] {[23,24] name[25,28] name[29,31] name[32,35] }[36,37] ;[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExportNamedDeclaration[0,15]
    specifiers: ExportSpecifier[9,12]
      local: Identifier[9,12] name="foo"
      exported: Identifier[9,12] name="foo"
  body[1]: ExportNamedDeclaration[16,38]
    specifiers: ExportSpecifier[25,35]
      local: Identifier[25,28] name="bar"
      exported: Identifier[32,35] name="foo"
```

## parses: errors

```
warning[32,35]:duplicate-export warning[9,12]:module-export-undefined warning[25,28]:module-export-undefined
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'foo' (2:16)
```
