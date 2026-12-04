## tokenizes: tokens

```
const[0,5] name[6,12] =[13,14] new[15,18] name[19,25] ([25,26] name[26,32] {[33,34] export[39,45] const[46,51] name[52,55] =[56,57] string[58,63|59,62]="foo" ;[63,64] }[65,66] )[66,67] ;[67,68] end=69
```

## parses: tree

```
undefined
```

## parses: errors

```
error[33,34]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:33)
```
