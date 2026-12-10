## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] :[3,4] name[4,5] [[5,6] num[6,7] ][7,8] }[8,9] )[9,10] =>[10,12] num[12,13] end=14
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,5]:invalid-lhs
```

## prints {"mode":"beautify"}: code

```
throws: Assigning to rvalue (1:4)
```
