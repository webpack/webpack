## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] num[9,10] }[11,12] =[13,14] num[15,16] ;[16,17] end=17
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,10]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:9)
```
