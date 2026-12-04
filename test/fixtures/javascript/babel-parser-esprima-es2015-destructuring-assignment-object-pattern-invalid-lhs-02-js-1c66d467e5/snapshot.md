## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] :[3,4] this[5,9] }[9,10] =[11,12] num[13,14] )[14,15] ;[15,16] end=17
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,9]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:5)
```
