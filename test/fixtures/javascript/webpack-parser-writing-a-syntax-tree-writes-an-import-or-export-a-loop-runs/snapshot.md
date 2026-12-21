## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] ;[6,7] )[7,8] import[9,15] name[16,17] name[18,22] string[23,26|24,25]="b" ;[26,27] end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,15]:unexpected-import-export
```

## prints {"mode":"beautify"}: code

```
throws: 'import' and 'export' may only appear at the top level (1:9)
```

## parses {"options":{"allowImportExportEverywhere":true,"sourceType":"module"}}: tree

```
Program[0,27] sourceType="module"
  body: ForStatement[0,27]
    body: ImportDeclaration[9,27]
      specifiers: ImportDefaultSpecifier[16,17]
        local: Identifier[16,17] name="a"
      source: Literal[23,26] value="b" raw="\"b\""
```

## parses {"options":{"sourceType":"module","preserveParens":true,"allowImportExportEverywhere":true}}: tree

```
Program[0,27] sourceType="module"
  body: ForStatement[0,27]
    body: ImportDeclaration[9,27]
      specifiers: ImportDefaultSpecifier[16,17]
        local: Identifier[16,17] name="a"
      source: Literal[23,26] value="b" raw="\"b\""
```
