## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] num[12,13] ;[13,14] export[15,21] {[22,23] name[24,27] }[28,29] with[30,34] {[35,36] name[37,41] :[41,42] string[43,49|44,48]="json" }[50,51] ;[51,52] end=53
```

## parses: tree

```
undefined
```

## parses: errors

```
error[30,34]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:15)
```
