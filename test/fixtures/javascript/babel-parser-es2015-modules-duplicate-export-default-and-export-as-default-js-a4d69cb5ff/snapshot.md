## tokenizes: tokens

```
export[0,6] default[7,14] function[15,23] ([23,24] )[24,25] {[26,27] }[27,28] ;[28,29] export[30,36] {[37,38] name[39,42] name[43,45] default[46,53] }[54,55] ;[55,56] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: ExportDefaultDeclaration[0,28]
    declaration: FunctionDeclaration[15,28]
      body: BlockStatement[26,28]
  body[1]: EmptyStatement[28,29]
  body[2]: ExportNamedDeclaration[30,56]
    specifiers: ExportSpecifier[39,53]
      local: Identifier[39,42] name="foo"
      exported: Identifier[46,53] name="default"
```

## parses: errors

```
warning[46,53]:duplicate-default-export warning[39,42]:module-export-undefined
```

## parses: script

```
undefined
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'default' (2:16)
```
