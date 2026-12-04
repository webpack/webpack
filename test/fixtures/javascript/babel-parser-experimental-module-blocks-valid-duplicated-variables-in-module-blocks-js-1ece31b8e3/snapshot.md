## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] string[12,17|13,16]="foo" ;[17,18] const[19,24] name[25,26] =[27,28] name[29,35] {[36,37] const[40,45] name[46,49] =[50,51] string[52,57|53,56]="foo" ;[57,58] }[59,60] ;[60,61] end=62
```

## parses: tree

```
undefined
```

## parses: errors

```
error[36,37]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:17)
```
