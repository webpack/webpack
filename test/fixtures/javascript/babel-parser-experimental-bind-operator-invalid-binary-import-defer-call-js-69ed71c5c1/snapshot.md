## tokenizes: tokens

```
name[0,1] :[1,2] :[2,3] import[3,9] .[9,10] name[10,15] ([15,16] string[16,21|17,20]="foo" )[21,22] end=23
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,3]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:2)
```
