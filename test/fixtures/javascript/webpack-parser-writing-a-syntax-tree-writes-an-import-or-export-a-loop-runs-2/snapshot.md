## tokenizes: tokens

```
while[0,5] ([6,7] name[7,8] )[8,9] export[10,16] const[17,22] name[23,24] =[25,26] num[27,28] ;[28,29] end=29
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,16]:unexpected-import-export
```

## prints {"mode":"beautify"}: code

```
throws: 'import' and 'export' may only appear at the top level (1:10)
```

## parses {"options":{"allowImportExportEverywhere":true,"sourceType":"module"}}: tree

```
Program[0,29] sourceType="module"
  body: WhileStatement[0,29]
    test: Identifier[7,8] name="x"
    body: ExportNamedDeclaration[10,29]
      declaration: VariableDeclaration[17,29] kind="const"
        declarations: VariableDeclarator[23,28]
          id: Identifier[23,24] name="c"
          init: Literal[27,28] value=1 raw="1"
```

## parses {"options":{"sourceType":"module","preserveParens":true,"allowImportExportEverywhere":true}}: tree

```
Program[0,29] sourceType="module"
  body: WhileStatement[0,29]
    test: Identifier[7,8] name="x"
    body: ExportNamedDeclaration[10,29]
      declaration: VariableDeclaration[17,29] kind="const"
        declarations: VariableDeclarator[23,28]
          id: Identifier[23,24] name="c"
          init: Literal[27,28] value=1 raw="1"
```
