## tokenizes: tokens

```
name[0,1] ?[2,3] name[4,5] :[6,7] ([8,9] name[9,10] =>[11,13] {[14,15] }[15,16] )[16,17] _=[18,20] error[21,22]:unterminated-reg-exp end=21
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
