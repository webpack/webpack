## tokenizes: tokens

```
const[0,5] if[6,8] =[9,10] {[11,12] }[12,13] ;[13,14] export[15,21] {[22,23] name[24,28] if[29,31] }[32,33] ;[33,34] end=35
```

## parses: tree

```
undefined
```

## parses: errors

```
error[6,8]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'if' (1:6)
```
