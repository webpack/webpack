## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,16] =[17,18] name[19,20] ;[20,21] return[22,28] name[29,34] ==/!=/===/!==[35,37] null[38,42] ?[43,44] name[45,54] :[55,56] name[57,58] end=58
```

## parses: tree

```
undefined
```

## parses: errors

```
error[22,28]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (1:22)
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"event-handler"}: code

```
var v=5;return(value=v)==null?void 0:v
```
