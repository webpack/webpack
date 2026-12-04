## tokenizes: tokens

```
name[0,1] =[2,3] string[4,7|5,6]="a" string[8,11|9,10]="b" end=11
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
