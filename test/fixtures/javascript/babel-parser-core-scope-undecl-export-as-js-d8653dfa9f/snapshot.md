## tokenizes: tokens

```
export[0,6] {[7,8] name[9,16] name[17,19] name[20,27] }[28,29] ;[29,30] function[31,39] name[40,47] ([47,48] )[48,49] {[50,51] }[51,52] end=53
```

## parses: tree

```
Program[0,53] sourceType="module"
  body[0]: ExportNamedDeclaration[0,30]
    specifiers: ExportSpecifier[9,27]
      local: Identifier[9,16] name="encrypt"
      exported: Identifier[20,27] name="decrypt"
  body[1]: FunctionDeclaration[31,52]
    id: Identifier[40,47] name="decrypt"
    body: BlockStatement[50,52]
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
