## tokenizes: tokens

```
if[0,2] ([3,4] num[4,5] )[5,6] import[7,13] string[14,21|15,20]="acorn" ;[21,22] end=22
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,13]:unexpected-import-export
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'import' and 'export' may only appear at the top level (1:7)
```
