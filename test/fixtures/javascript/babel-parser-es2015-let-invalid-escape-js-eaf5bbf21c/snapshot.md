## tokenizes: tokens

```
name[0,8]="let" name[9,10] =[11,12] num[13,14] end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,8]:unexpected-reserved-word error[9,10]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
