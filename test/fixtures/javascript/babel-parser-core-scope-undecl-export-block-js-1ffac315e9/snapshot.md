## tokenizes: tokens

```
{[0,1] function[4,12] name[13,20] ([20,21] )[21,22] {[23,24] }[24,25] }[26,27] export[28,34] {[35,36] name[37,44] }[45,46] end=47
```

## parses: tree

```
Program[0,47] sourceType="module"
  body[0]: BlockStatement[0,27]
    body: FunctionDeclaration[4,25]
      id: Identifier[13,20] name="encrypt"
      body: BlockStatement[23,25]
  body[1]: ExportNamedDeclaration[28,46]
    specifiers: ExportSpecifier[37,44]
      local: Identifier[37,44] name="encrypt"
      exported: Identifier[37,44] name="encrypt"
```

## parses: errors

```
warning[37,44]:module-export-undefined
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Export 'encrypt' is not defined (4:9)
```
