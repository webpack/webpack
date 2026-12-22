## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] for[7,10] ([11,12] name[12,13] name[14,16] name[17,18] )[18,19] export[20,26] {[27,28] name[29,30] }[31,32] ;[32,33] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,26]:unexpected-import-export
```

## prints {"mode":"beautify"}: code

```
throws: 'import' and 'export' may only appear at the top level (1:20)
```

## parses {"options":{"allowImportExportEverywhere":true,"sourceType":"module"}}: tree

```
Program[0,33] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="d"
  body[1]: ForOfStatement[7,33]
    left: Identifier[12,13] name="d"
    right: Identifier[17,18] name="e"
    body: ExportNamedDeclaration[20,33]
      specifiers: ExportSpecifier[29,30]
        local: Identifier[29,30] name="d"
        exported: Identifier[29,30] name="d"
```

## parses {"options":{"sourceType":"module","preserveParens":true,"allowImportExportEverywhere":true}}: tree

```
Program[0,33] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="d"
  body[1]: ForOfStatement[7,33]
    left: Identifier[12,13] name="d"
    right: Identifier[17,18] name="e"
    body: ExportNamedDeclaration[20,33]
      specifiers: ExportSpecifier[29,30]
        local: Identifier[29,30] name="d"
        exported: Identifier[29,30] name="d"
```
