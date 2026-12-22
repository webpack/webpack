## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] import[16,22] name[23,24] name[25,29] string[30,33|31,32]="b" }[34,35] end=35
```

## parses: tree

```
undefined
```

## parses: errors

```
error[16,22]:unexpected-import-export
```

## prints {"mode":"beautify"}: code

```
throws: 'import' and 'export' may only appear at the top level (2:2)
```

## prints {"mode":"minify","mangle":true}: code

```
throws: "Import" statement may only appear at the top level
```
