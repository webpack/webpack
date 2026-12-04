## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] name[5,6] ?[7,8] name[9,10] :[11,12] name[13,14] )[14,15] =>[16,18] name[19,20] ;[20,21] end=21
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:5)
```
