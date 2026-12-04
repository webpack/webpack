## tokenizes: tokens

```
const[0,5] name[6,16] =[17,18] import[19,25] ([25,26] ?[26,27] ,[27,28] {[29,30] with[31,35] :[35,36] {[37,38] name[39,43] :[43,44] string[45,51|46,50]="json" }[52,53] }[54,55] )[55,56] ;[56,57] end=58
```

## parses: tree

```
undefined
```

## parses: errors

```
error[26,27]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:26)
```
