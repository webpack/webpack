## tokenizes: tokens

```
name[0,5] :[5,6] name[7,12] :[12,13] name[14,15] ;[15,16] end=16
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,12]:label-redeclaration
```

## prints {"mode":"beautify"}: code

```
throws: Label 'label' is already declared (1:7)
```
