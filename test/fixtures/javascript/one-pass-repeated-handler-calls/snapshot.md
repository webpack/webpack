## tokenizes: tokens

```
function[0,8] name[9,11] ([11,12] name[12,17] )[17,18] {[19,20] name[22,29] .[29,30] name[30,33] ([33,34] name[34,39] )[39,40] ;[40,41] }[42,43] name[44,46] ([46,47] string[47,56|48,55]="handler" )[56,57] ;[57,58] name[59,61] ([61,62] string[62,71|63,70]="handler" )[71,72] ;[72,73] return[74,80] name[81,83] ([83,84] string[84,93|85,92]="handler" )[93,94] ;[94,95] end=96
```

## parses: tree

```
undefined
```

## parses: errors

```
error[74,80]:illegal-return
```

## prints {"mode":"beautify"}: code

```
throws: 'return' outside of function (6:0)
```

## prints {"mode":"minify","sourceType":"event-handler","compress":{},"mangle":false}: code

```
function id(value){console.log(value)}id("handler");id("handler");return id("handler")
```

## prints {"mode":"minify","sourceType":"event-handler","compress":{},"mangle":true}: code

```
function d(d){console.log(d)}d("handler");d("handler");return d("handler")
```
