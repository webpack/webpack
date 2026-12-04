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

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'import' and 'export' may only appear at the top level (1:2)
```
