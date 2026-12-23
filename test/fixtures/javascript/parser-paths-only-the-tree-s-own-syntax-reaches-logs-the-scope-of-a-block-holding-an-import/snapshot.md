## tokenizes: tokens

```
{[0,1] import[2,8] name[9,10] name[11,15] string[16,19|17,18]="y" ;[19,20] }[21,22] end=22
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,8]:unexpected-import-export
```

## prints {"mode":"beautify"}: code

```
throws: 'import' and 'export' may only appear at the top level (1:2)
```

## parses {"entry":"analyzeScope","options":{"allowImportExportEverywhere":true}}: scopes

```
#0 global Program@0
  #1 module Program@0
    #2 block BlockStatement@0
      x [9,10]
```
